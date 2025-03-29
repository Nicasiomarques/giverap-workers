export type FetchMetricsFromSentio = (lst: string) => Promise<{
  lst: string;
  total_fee: string;
  totalProcol_fee: string;
  total_users: number;
  tvl: number;
}>;
