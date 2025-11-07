export interface WwGateway {
  getMetrics: () => Promise<Array<{ tvl: string; [key: string]: any }>>;
  getAprFromSentio: (lst: string) => Promise<{
    lst: string;
    apr?: number;
    apy?: number;
    [key: string]: any;
  } | null>;
  getTotalUsers: () => Promise<number>;
}

