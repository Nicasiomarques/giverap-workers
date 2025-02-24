import { BlizzardEvents } from "@/src/adapters/sui-events/sui-events.types";
import { TSUIEvent } from "@/src/core/domain/events/sui-event.contracts";

export interface IEventRepository {
  saveEvent: (
    EventName: BlizzardEvents,
    eventPayload: TSUIEvent,
  ) => Promise<void>;
}
