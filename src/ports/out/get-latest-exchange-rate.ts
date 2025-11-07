export interface SyncExchangeRate {
  lst: string;
  wal_epoch: number;
  total_wal_value: string;
  lst_value: string;
}

export interface GetLatestExchangeRatesByLst {
  (lst: string): Promise<SyncExchangeRate[] | null>;
}

