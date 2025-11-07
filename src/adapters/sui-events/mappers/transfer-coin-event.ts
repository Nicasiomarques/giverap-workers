import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { TransferCoinEvent } from "@/src/core/domain/events/sui-event.contracts";
import { mapUniqueProps, WithUnique } from "@/src/shared/mapper-helpers";

export const mapTransferCoinEventToDomain = (
  event: SuiEvent<TransferCoinEvent>,
): WithUnique<TransferCoinEvent> => ({
  ...mapUniqueProps(event),
  amount: event.amount,
  note: event.note,
  receiver: event.receiver,
  sender: event.sender,
});
export interface THandleTransferCoinEvent {
  (event: SuiEvent<TransferCoinEvent>): TransferCoinEvent;
}

