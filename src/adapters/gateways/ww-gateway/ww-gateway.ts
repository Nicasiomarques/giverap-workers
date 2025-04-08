import { WwGateway } from "@/src/ports/out/ww-gateway";

import { fetchApr } from "./fetch-apr";
import { fetchMetrics } from "./fetch-metrics";
import { getTotalUsersFromSentio } from "./get-total-users-from-sentio";

export const wwGateway: WwGateway = {
  async getMetrics() {
    return await fetchMetrics();
  },
  async getAprFromSentio(lst) {
    const result = await fetchApr({ lst });
    return result.syncSqlResponse.result.rows?.[0];
  },
  async getTotalUsers() {
    return await getTotalUsersFromSentio();
  },
};
