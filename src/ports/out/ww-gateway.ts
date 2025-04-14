export type WwGateway = {
  getMetrics(): Promise<
    Array<{
      lst: string;
      total_fee: string;
      total_protocol_fee: string;
      total_users: number;
      tvl: string;
    }>
  >;
  getAprFromSentio(lst: string): Promise<{
    lst: string;
    apr: string;
  }>;
  getTotalUsers(): Promise<number>;
};
