import { sentioRequest } from "../utils/sentio-request";

const METRICS_URL = process.env.SENTIO_METRICS_URL as string;

type Props = {
  lst: string;
};

type Response = {
  syncSqlResponse: {
    result: {
      rows: Array<{
        lst: string;
        total_fee: string;
        totalProcol_fee: string;
        total_users: number;
        tvl: number;
      }>;
    };
  };
};

export const fetchMetrics = async ({ lst }: Props) => {
  return await sentioRequest<Response>({ url: METRICS_URL, lst });
};
