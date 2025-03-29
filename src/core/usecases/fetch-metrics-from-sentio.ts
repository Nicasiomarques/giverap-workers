import { FetchMetricsFromSentio } from "@/src/ports/in/fetch-metrics-from-sentio";
import { WwGateway } from "@/src/ports/out/ww-gateway";

type Deps = {
  readonly wwGateway: Pick<WwGateway, "getMetrics">;
};

type BuildFetchMetricsFromSentio = (deps: Deps) => FetchMetricsFromSentio;

export const fetchMetricsFromSentio: BuildFetchMetricsFromSentio =
  ({ wwGateway }) =>
  async (lst) => {
    return await wwGateway.getMetrics(lst);
  };
