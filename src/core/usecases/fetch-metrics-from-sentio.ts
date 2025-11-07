import { _env } from "@/src/config/_env";
import { FetchMetricsFromSentio } from "@/src/ports/in/fetch-metrics-from-sentio";
import { WwRepository } from "@/src/ports/out/ww-repository";

import { WithCache } from "./with-cache";

type Deps = {
  readonly wwRepo: Pick<WwRepository, "getMetrics" | "getTotalUsers">;
  readonly withCache: WithCache;
};

type BuildFetchMetricsFromSentio = (deps: Deps) => FetchMetricsFromSentio;

export const fetchMetricsFromSentio: BuildFetchMetricsFromSentio =
  ({ wwRepo, withCache }) =>
  async () => {
    const cacheKey = `metrics`;

    const fetchData = async () => {
      const metrics = await wwRepo.getMetrics();
      const totalUsers = await wwRepo.getTotalUsers();
      const totalTvl = metrics.reduce((acc: number, cur: { tvl: string }) => {
        return acc + parseFloat(cur.tvl);
      }, 0);

      return {
        data: metrics,
        totalUsers,
        totalTvl,
      };
    };

    return withCache(cacheKey, () => fetchData(), _env.SENTIO_CACHE_IN_SECONDS);
  };
