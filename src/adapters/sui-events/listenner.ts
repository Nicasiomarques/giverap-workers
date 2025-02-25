import { serverLogger } from "@/src/adapters/logging";
import { BlizzardEvents } from "@/src/core/domain/events";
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
  const { hasNextPage, data, nextCursor } = await client.queryEvents({
    query: { MoveEventType: getEventTypeByName(name), ...filter },
    limit: limit ?? 50,
    order: "ascending",
    cursor,
  });

  if (data.length) await callback(data);

  serverLogger.info(`Processing on ${name}: ${data.length}`);

  return hasNextPage
    ? getEvents(callback, { name, client, filter, cursor: nextCursor })
    : nextCursor;
};

export const createSubscribe =
  (suiEventCursor: SuiEventCursor.Response, client = makeSuiClient()) =>
  <T>(
    name: BlizzardEvents,
    handler: SuiEventHandler<SuiEvent<T>>,
  ): Unsubscribe =>
    polling(
      `sui-events-${name}`,
      async () => {
        const cursor = await suiEventCursor.fetchLastCursor(name);

        const nextCursor = await getEvents(
          async (events) => {
            for (const event of events) {
              await handler(intoSuiEvent<T>(event));
            }
          },
          { name, limit: 1, client, cursor },
        );

        if (nextCursor) {
          suiEventCursor.saveCursor({
            type: getEventTypeByName(name),
            eventSeq: nextCursor.eventSeq,
            txDigest: nextCursor.txDigest,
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
