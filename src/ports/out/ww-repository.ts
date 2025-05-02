export type WwRepository = {
  getMetrics(): Promise<
    Array<{
      lst: string;
      total_fee: string;
      total_protocol_fee: string;
      total_users: number;
      tvl: string;
    }>
  >;
  getTotalUsers(): Promise<number>;
};
