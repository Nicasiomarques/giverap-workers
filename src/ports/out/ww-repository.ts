export interface WwRepository {
  getMetrics: () => Promise<Array<{ tvl: string; [key: string]: any }>>;
  getTotalUsers: () => Promise<number>;
}

