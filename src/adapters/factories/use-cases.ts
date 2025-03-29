import { fetchMetricsFromSentio } from "@/src/core/usecases/fetch-metrics-from-sentio";

import { makeWwGateway } from "./gateways";

export const makeFetchMetricsFromSentio = () =>
  fetchMetricsFromSentio({
    wwGateway: makeWwGateway(),
  });
