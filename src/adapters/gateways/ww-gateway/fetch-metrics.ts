import { _env } from "@/src/config/_env";

import { sentioRequest } from "../utils/sentio-request";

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
  return await sentioRequest<Response>({
    url: `${_env.SENTIO_API_BASE_URL}/get-apr-by-lst?version=0&cache_policy.ttl_secs=120&cache_policy.refresh_ttl_secs=120&size=1`,
    lst,
  });
};
