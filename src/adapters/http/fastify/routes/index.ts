import { FastifyPluginAsync } from "fastify";

import { makeFetchCoins } from "@/src/adapters/factories";
import { fetchCoinsController } from "@/src/adapters/http/fastify/controllers";
import { fetchCoinsControllerSchema } from "@/src/adapters/http/fastify/docs";

const routes: FastifyPluginAsync = async (fastify) => {
  await fastify.register(async (fastify) => {
    fastify.get(
      "/coins",
      fetchCoinsControllerSchema,
      fetchCoinsController({
        fetchCoins: makeFetchCoins(),
      }),
    );
  });
};

export default routes;
