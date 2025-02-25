import "dotenv/config";
import "module-alias/register";

import { initSequelizeDatabase } from "./adapters/db/sequelize";
import { serverLogger } from "./adapters/logging";
import { initSuiEventListener } from "./adapters/sui-events";

const validateEnv = () => {
  const requiredEnvVars = [
    "DATABASE_URL",
    "EVENTS_POLL_INTERVAL",
    "EVENT_PACKAGE_ID",
  ];

  const missingEnvVars = requiredEnvVars.filter(
    (envVar) => !process.env[envVar],
  );

  if (missingEnvVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingEnvVars.join(", ")}`,
    );
  }
};

const startWorker = async () => {
  try {
    validateEnv();
    await initSequelizeDatabase();
    initSuiEventListener();
  } catch (error) {
    serverLogger.error("Application failed to start:", error);
    if (error instanceof Error) {
      serverLogger.error("[startWorker]: ", error.stack);
    }
    process.exit(1);
  }
};

startWorker();

process.on("uncaughtException", (err) => {
  serverLogger.error("Fatal: unhandled exception:", err);

  //process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  serverLogger.error("Fatal: unhandled rejection:", { reason, promise });
  //process.exit(1);
});
