export interface FetchMetricsFromSentio {
  (): Promise<{
    data: Array<{ tvl: string; [key: string]: any }>;
    totalUsers: number;
    totalTvl: number;
  }>;
}

