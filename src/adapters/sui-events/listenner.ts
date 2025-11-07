import { serverLogger } from "@/src/adapters/logging";
import { ContractEvents } from "@/src/core/domain/events";
import { SuiEventCursor } from "@/src/ports/in/sui-event-cursor";
import { polling } from "@/src/shared/helpers";

import { makeSuiClient } from "../factories";
import {
  GetEvents,
  SuiEvent,
  SuiEventHandler,
  Unsubscribe,
} from "./sui-events.types";
import { getEventTypeByName, intoSuiEvent } from "./sui-events.utils";

export const getEvents: GetEvents = async (
  callback,
  { client, filter, cursor, name, limit },
) => {
  console.log("getEventTypeByName(name)", getEventTypeByName(name));
  const { hasNextPage, data, nextCursor } = await client.queryEvents({
    limit,
    cursor,
    order: "ascending",
    query: { MoveEventType: getEventTypeByName(name), ...filter },
  });

  if (data.length) await callback(data);

  serverLogger.info(`Processing on ${name}: ${data.length}`);

  return hasNextPage
    ? getEvents(callback, { name, client, filter, cursor: nextCursor ?? null })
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
        const cursor = await suiEventCursor.fetchLastCursor(name);

        const nextCursor = await getEvents(
          async (events) => {
            for (const event of events) await handler(intoSuiEvent<T>(event));
          },
          {
            name,
            client,
            cursor,
            limit: Number(process.env.LISTENER_LIMIT ?? 50),
          },
        );

        if (nextCursor)
          suiEventCursor.saveCursor({
            ...nextCursor,
            type: getEventTypeByName(name),
          });
      },
      Number(process.env.EVENTS_POLL_INTERVAL!),
    );

export const createSuiEventListener = (
  suiEventCursor: SuiEventCursor.Response,
) => ({
  subscribe: createSubscribe(suiEventCursor),
});
