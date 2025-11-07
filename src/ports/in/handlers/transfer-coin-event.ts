import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { TransferCoinEvent } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";

export const mapTransferCoinEventToDomain = (
  event: SuiEvent<Raw<TransferCoinEvent>>,
): TransferCoinEvent => ({
  ...defaultMapper(event),
  amount: event.parsedJson.amount,
  note: event.parsedJson.note,
  receiver: event.parsedJson.receiver,
  sender: event.parsedJson.sender,
});

export interface THandleTransferCoinEvent {
  (event: TransferCoinEvent): void;
}
