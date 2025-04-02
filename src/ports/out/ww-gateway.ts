export type WwGateway = {
  getMetrics(lst: string): Promise<{
    lst: string;
    total_fee: string;
    totalProcol_fee: string;
    total_users: number;
    tvl: number;
  }>;
  getAprFromSentio(lst: string): Promise<{
    lst: string;
    apr: string;
  }>;
};
