import { FetchMetricsFromSentio } from "@/src/ports/in/fetch-metrics-from-sentio";
import { WwGateway } from "@/src/ports/out/ww-gateway";

import { WithCache } from "./with-cache";

type Deps = {
  readonly wwGateway: Pick<WwGateway, "getMetrics">;
  readonly withCache: WithCache;
};

type BuildFetchMetricsFromSentio = (deps: Deps) => FetchMetricsFromSentio;

export const fetchMetricsFromSentio: BuildFetchMetricsFromSentio =
  ({ wwGateway, withCache }) =>
  async (lst) => {
    const cacheKey = `metrics:${lst}`;
    const sixMinutesInSeconds = 6 * 60;

    return withCache(
      cacheKey,
      () => wwGateway.getMetrics(lst),
      sixMinutesInSeconds,
    );
  };
