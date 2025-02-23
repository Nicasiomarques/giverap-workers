import { MemezEvents } from "@/src/adapters/sui-events/sui-events.type";
import { TSUIEvent } from "@/src/core/domain/events/sui-event.contracts";

export interface IEventRepository {
  saveEvent: (EventName: MemezEvents, eventPayload: TSUIEvent) => Promise<void>;
}
