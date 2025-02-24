import { BlizzardEvents } from "@/src/core/domain/events";

import { eventHandlers } from "../factories/handlers";
import { serverLogger } from "../logging";
import { SuiEvent } from "./sui-events.types";

interface EventHandlerConfig {
  name: BlizzardEvents;
  handler: (event: SuiEvent<unknown>) => Promise<void>;
}

const createEventHandler = (
  eventName: BlizzardEvents,
  handler: (typeof eventHandlers)[keyof typeof eventHandlers],
): EventHandlerConfig => ({
  name: eventName,
  handler: async (event: SuiEvent<unknown>) => {
    try {
      serverLogger.info(`Handling event handler for: ${event.metadata.type}`);
      await handler.handler(event);
    } catch (error) {
      serverLogger.error(`Fail handling event ${event.metadata.type}:`, error);
      throw error;
    }
  },
});

export const suiEventHandlers: EventHandlerConfig[] = Object.entries(
  eventHandlers,
).map(([eventName, handler]) =>
  createEventHandler(eventName as BlizzardEvents, handler),
);
