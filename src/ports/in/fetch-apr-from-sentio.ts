export interface FetchAprFromSentio {
  (lst: string): Promise<{
    lst: string;
    apr?: number;
    apy?: number;
    [key: string]: any;
  }>;
}

