import { fetchMetricsFromSentioController } from "../http/express/fetch-metrics-from-sentio-controller";
import { makeFetchMetricsFromSentio } from "./use-cases";

export const makeFetchMetricsFromSentioController = () =>
  fetchMetricsFromSentioController(makeFetchMetricsFromSentio());
