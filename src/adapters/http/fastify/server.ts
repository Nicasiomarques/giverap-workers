import { serverLogger } from "@/src/adapters/logging";

import { fastify } from "./app";

export const startServer = async () => {
  try {
    const port = process.env.PORT ? Number.parseInt(process.env.PORT) : 3701;
    await fastify.listen({
      port,
      host: "0.0.0.0",
    });
    serverLogger.info(`Server listening on port '${port}'`);
  } catch (err) {
    serverLogger.error(err);
    process.exit(1);
  }
};
