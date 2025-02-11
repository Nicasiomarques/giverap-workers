import cors from "@fastify/cors";
import fastifyRateLimit from "@fastify/rate-limit";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import Fastify from "fastify";

import routes from "./routes";

export const fastify = Fastify({
  logger: true,
});

//swagger
fastify.register(fastifySwagger, {
  openapi: {
    openapi: "3.0.0",
    info: {
      title: "Coin Metadata API V1",
      description: "API that returns the metadata of coins on the Sui network.",
      version: "0.1.0",
    },
  },
});

fastify.register(fastifySwaggerUi, {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "full",
    deepLinking: false,
  },
});

fastify.register(cors, {
  origin: process.env.CORS_ALLOWED_ORIGIN!,
});

fastify.register(fastifyRateLimit, {
  max: 60,
});

//routes
fastify.register(routes, { prefix: "/api/v1" });
