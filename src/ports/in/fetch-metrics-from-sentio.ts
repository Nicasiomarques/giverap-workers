export type FetchMetricsFromSentio =
  () => Promise<FetchMetricsFromSentio.Response>;
export namespace FetchMetricsFromSentio {
  export type Response = {
    data: Array<{
      lst: string;
      total_fee: string;
      total_protocol_fee: string;
      total_users: number;
      tvl: string;
    }>;
    totalUsers: number;
    totalTvl: number;
  };
}
