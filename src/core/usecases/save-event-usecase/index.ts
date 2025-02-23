import { eventHandlers, EventType } from "@/src/adapters/factories/handlers";
import { GenericHandlerPort } from "@/src/ports/out/generic-handler";

type SaveEventArgs = {
  eventType: EventType;
  payload: (typeof eventHandlers)[EventType]["payloadType"];
};

type SaveEventDeps = {
  eventHandlers: Record<
    EventType,
    { handler: GenericHandlerPort<any>; payloadType: any }
  >;
};

export const saveEvent =
  ({ eventHandlers }: SaveEventDeps) =>
  async ({ eventType, payload }: SaveEventArgs): Promise<void> => {
    const handler = eventHandlers[eventType].handler;

    if (!handler) {
      throw new Error(`Handler not found for this event: ${eventType}`);
    }

    await handler.handle(payload);
  };
