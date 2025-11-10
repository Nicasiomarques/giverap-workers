import { serverLogger } from "@/src/adapters/logging";
import { ContractEvents } from "@/src/core/domain/events/contract-events";
import { SuiEventCursor } from "@/src/ports/in/sui-event-cursor";
import { polling } from "@/src/shared/helpers";

import { makeSuiClient } from "../factories";
import {
  GetEvents,
  SuiEvent,
  SuiEventHandler,
  Unsubscribe,
} from "./sui-events.types";
import { getEventTypesByName, intoSuiEvent } from "./sui-events.utils";

export const getEvents: GetEvents = async (
  callback,
  { client, filter, cursor, name, limit, eventType },
) => {
  const { hasNextPage, data, nextCursor } = await client.queryEvents({
    limit,
    cursor,
    order: "ascending",
    query: { MoveEventType: eventType, ...filter },
  });

  if (data.length) await callback(data);

  serverLogger.info(`Processing ${eventType}: ${data.length}`);

  return hasNextPage
    ? getEvents(
        callback,
        { name, client, filter, cursor: nextCursor ?? null, limit, eventType },
      )
    : (nextCursor ?? null);
};

export const createSubscribe =
  (suiEventCursor: SuiEventCursor.Response, client = makeSuiClient()) =>
  <T>(
    name: ContractEvents,
    handler: SuiEventHandler<SuiEvent<T>>,
  ): Unsubscribe =>
    polling(
      `sui-events-${name}`,
      async () => {
        const eventTypes = getEventTypesByName(name);

        if (!eventTypes.length) {
          serverLogger.warn(`No Move event types configured for ${name}.`);
          return;
        }

        for (const eventType of eventTypes) {
          const cursor = await suiEventCursor.fetchLastCursor(eventType);

          const nextCursor = await getEvents(
            async (events) => {
              for (const event of events)
                await handler(intoSuiEvent<T>(event));
            },
            {
              name,
              client,
              cursor,
              eventType,
              limit: Number(process.env.LISTENER_LIMIT ?? 50),
            },
          );

          if (nextCursor)
            suiEventCursor.saveCursor({
              ...nextCursor,
              type: eventType,
            });
        }
      },
      Number(process.env.EVENTS_POLL_INTERVAL!),
    );

export const createSuiEventListener = (
  suiEventCursor: SuiEventCursor.Response,
) => ({
  subscribe: createSubscribe(suiEventCursor),
});
