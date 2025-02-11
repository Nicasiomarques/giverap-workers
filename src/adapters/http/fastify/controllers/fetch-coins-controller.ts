import { FastifyReply, RouteHandlerMethod } from "fastify";

import { serverError } from "@/src/adapters/http/fastify/helpers";
import { serverLogger } from "@/src/adapters/logging";
import { FetchCoins } from "@/src/ports/in";

type Dependencies = {
  fetchCoins: FetchCoins;
};

type BuildFetchCoinsController = (
  dependencies: Dependencies,
) => RouteHandlerMethod;

export const fetchCoinsController: BuildFetchCoinsController =
  ({ fetchCoins }) =>
  async (__, reply: FastifyReply) => {
    try {
      return await fetchCoins();
    } catch (e) {
      serverLogger.error(e);
      return serverError(reply);
    }
  };
