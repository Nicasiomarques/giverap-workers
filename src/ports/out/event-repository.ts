import { ContractEvents } from "@/src/adapters/sui-events/sui-events.types";
import { TContractEvent } from "@/src/core/domain/events/sui-event.contracts";

export interface IEventRepository {
  saveEvent: (
    EventName: ContractEvents,
    eventPayload: TContractEvent,
  ) => Promise<void>;
}
