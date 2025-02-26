import { BlizzardEvents } from "@/src/adapters/sui-events/sui-events.types";
import { TBlizzardEvent } from "@/src/core/domain/events/sui-event.contracts";

export interface IEventRepository {
  saveEvent: (
    EventName: BlizzardEvents,
    eventPayload: TBlizzardEvent,
  ) => Promise<void>;
}
