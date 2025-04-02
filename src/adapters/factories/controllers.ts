import { fetchAprFromSentioController } from "../http/express/fetch-apr-from-sentio-controller";
import { fetchMetricsFromSentioController } from "../http/express/fetch-metrics-from-sentio-controller";
import {
  makeFetchAprFromSentio,
  makeFetchMetricsFromSentio,
} from "./use-cases";

export const makeFetchMetricsFromSentioController = () =>
  fetchMetricsFromSentioController(makeFetchMetricsFromSentio());

export const makeFetchAprFromSentioController = () =>
  fetchAprFromSentioController(makeFetchAprFromSentio());
