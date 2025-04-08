import { SyncExchangeRate } from "@/src/core/domain/events/sui-event.contracts";

export interface GetLatestExchangeRatesByLst {
  (lst: string): Promise<SyncExchangeRate[] | null>;
}
