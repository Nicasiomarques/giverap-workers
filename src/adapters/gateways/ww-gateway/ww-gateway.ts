import { WwGateway } from "@/src/ports/out/ww-gateway";

import { fetchApr } from "./fetch-apr";
import { fetchMetrics } from "./fetch-metrics";

export const wwGateway: WwGateway = {
  async getMetrics(lst) {
    const result = await fetchMetrics({ lst });
    return result.syncSqlResponse.result.rows?.[0];
  },
  async getAprFromSentio(lst) {
    const result = await fetchApr({ lst });
    return result.syncSqlResponse.result.rows?.[0];
  },
};
