import { FetchMetricsFromSentio } from "@/src/ports/in/fetch-metrics-from-sentio";
import { WwGateway } from "@/src/ports/out/ww-gateway";

import { WithCache } from "./with-cache";
import { _env } from "@/src/config/_env";

type Deps = {
  readonly wwGateway: Pick<WwGateway, "getMetrics" | 'getTotalUsers'>;
  readonly withCache: WithCache;
};

type BuildFetchMetricsFromSentio = (deps: Deps) => FetchMetricsFromSentio;

export const fetchMetricsFromSentio: BuildFetchMetricsFromSentio =
  ({ wwGateway, withCache }) =>
  async () => {
    const cacheKey = `metrics`;

    const fetchData = async () => {
      const metrics = await wwGateway.getMetrics()
      const totalUsers = await wwGateway.getTotalUsers()
      const totalTvl = metrics.reduce((acc, cur) => {
        return acc + parseFloat(cur.tvl)
      }, 0)

      return {
        data: metrics,
        totalUsers,
        totalTvl
      }
    }

    return withCache(
      cacheKey,
      () => fetchData(),
      _env.SENTIO_CACHE_IN_SECONDS,
    );
  };
