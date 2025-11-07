import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { TransferCoinEvent } from "@/src/core/domain/events/sui-event.contracts";
import { mapUniqueProps, Raw, WithUnique } from "@/src/shared/mapper-helpers";

export const mapTransferCoinEventToDomain = (
  event: SuiEvent<Raw<TransferCoinEvent>>,
): WithUnique<TransferCoinEvent> => ({
  amount: event.parsedJson.amount,
  note: event.parsedJson.note,
  receiver: event.parsedJson.receiver,
  ...mapUniqueProps(event),
});

export interface THandleTransferCoinEvent {
  (event: SuiEvent<Raw<TransferCoinEvent>>): TransferCoinEvent;
}
