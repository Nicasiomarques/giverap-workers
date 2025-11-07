export interface TransferCoinEvent {
  amount: string;
  note: string;
  receiver: string;
  sender: string;
}

export type TContractEvent =
  | TransferCoinEvent