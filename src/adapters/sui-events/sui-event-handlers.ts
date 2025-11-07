import { ContractEvents } from "@/src/core/domain/events";

import { eventHandlers } from "../factories/handlers";
import { serverLogger } from "../logging";
import { SuiEvent } from "./sui-events.types";

interface EventHandlerConfig {
  name: ContractEvents;
  handler: (event: SuiEvent<unknown>) => Promise<void>;
}

const createEventHandler = (
  eventName: ContractEvents,
  handler: (typeof eventHandlers)[keyof typeof eventHandlers],
): EventHandlerConfig => ({
  name: eventName,
  handler: async (event: SuiEvent<unknown>) => {
    console.log("rawEvent", JSON.stringify(event, null, 2));
    const handledPayload = eventHandlers[eventName].mapper(event);
    try {
      serverLogger.info(
        `Handling event handler for: ${eventName} ${JSON.stringify(handledPayload, null, 2)}\n\n`,
      );
      //await handler.handler(handledPayload);
    } catch (error) {
      serverLogger.error(
        `[createEventHandler]: Fail handling event ${eventName} ${JSON.stringify(handledPayload, null, 2)}: ${error}\n\n`,
      );
      if (error instanceof Error) {
        serverLogger.error("[startWorker]: ", error.stack);
      }
      throw error;
    }
  },
});

export const suiEventHandlers: EventHandlerConfig[] = Object.entries(
  eventHandlers,
).map(([eventName, handler]) =>
  createEventHandler(eventName as ContractEvents, handler),
);
