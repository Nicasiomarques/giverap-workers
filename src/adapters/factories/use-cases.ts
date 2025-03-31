import { fetchAprFromSentio } from "@/src/core/usecases/fetch-apr-from-sentio";
import { fetchMetricsFromSentio } from "@/src/core/usecases/fetch-metrics-from-sentio";

import { makeWwGateway } from "./gateways";

export const makeFetchMetricsFromSentio = () =>
  fetchMetricsFromSentio({
    wwGateway: makeWwGateway(),
  });

export const makeFetchAprFromSentio = () =>
  fetchAprFromSentio({
    wwGateway: makeWwGateway(),
  });
