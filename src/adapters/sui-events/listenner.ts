import { serverLogger } from "@/src/adapters/logging";
import { BlizzardEvents } from "@/src/core/domain/events";
import { polling } from "@/src/shared/helpers";

import { makeSuiClient } from "../factories";
import {
  GetEvents,
  SuiEvent,
  SuiEventHandler,
  Unsubscribe,
} from "./sui-events.type";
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

export const createSubscribe = (
  suiEventCursor: any,
  suiClient = makeSuiClient(),
) => {
  return <T>(
    name: BlizzardEvents,
    handler: SuiEventHandler<SuiEvent<T>>,
  ): Unsubscribe => {
    return polling(
      `sui-events-${name}`,
      async () => {
        const cursor = await suiEventCursor.fetchLastCursor(name);
        const nextCursor = await getEvents(
          async (events) =>
            events.forEach((event) => handler(intoSuiEvent<T>(event))),
          { name, limit: 1, client: suiClient, cursor },
        );
        if (nextCursor)
          await suiEventCursor.saveCursor({
            ...nextCursor,
            type: name,
            name,
          });
      },
      Number(process.env.EVENTS_POLL_INTERVAL!),
    );
  };
};

// Export a factory function that creates a listener instance
export const createSuiEventListener = (suiEventCursor: any) => {
  const suiClient = makeSuiClient();
  return {
    subscribe: createSubscribe(suiEventCursor, suiClient),
  };
};
