import { fetchAprFromSentio } from "@/src/core/usecases/fetch-apr-from-sentio";
import { fetchMetricsFromSentio } from "@/src/core/usecases/fetch-metrics-from-sentio";
import { withCache } from "@/src/core/usecases/with-cache";

import { redisRepository } from "../db/redis";
import { makeWwGateway, makeWwRepo } from "./gateways";

export const makeWithCache = () => withCache(redisRepository);

export const makeFetchMetricsFromSentio = () =>
  fetchMetricsFromSentio({
    wwRepo: makeWwRepo(),
    withCache: makeWithCache(),
  });

export const makeFetchAprFromSentio = () =>
  fetchAprFromSentio({
    wwGateway: makeWwGateway(),
    withCache: makeWithCache(),
  });
