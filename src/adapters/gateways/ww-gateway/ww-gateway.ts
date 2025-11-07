import { WwGateway } from "@/src/ports/out/ww-gateway";

import { fetchApr } from "./fetch-apr";
import { fetchMetrics } from "./fetch-metrics";
import { getTotalUsersFromSentio } from "./get-total-users-from-sentio";

export const wwGateway: WwGateway = {
  async getMetrics() {
    return await fetchMetrics();
  },
  async getAprFromSentio(lst: string) {
    const result = await fetchApr({ lst });
    const row = result.syncSqlResponse.result.rows?.[0];
    if (!row) return null;
    return {
      ...row,
      apr: row.apr ? parseFloat(row.apr) : undefined,
    };
  },
  async getTotalUsers() {
    return await getTotalUsersFromSentio();
  },
};
