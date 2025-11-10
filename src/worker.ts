import "dotenv/config";
import "module-alias/register";

import { ZodError } from "zod";

import {
  closeSequelizeConnection,
  initSequelizeDatabase,
} from "./adapters/db/sequelize";
import {
  closeGiverapConnection,
  initGiverapDatabase,
} from "./adapters/db/sequelize/giverap";
import { serverLogger } from "./adapters/logging";
import { initSuiEventListener } from "./adapters/sui-events";
import { initBackgroundJobs } from "./adapters/workers";

const validateEnv = () => {
  const requiredEnvVars = [
    "DATABASE_URL",
    "EVENTS_POLL_INTERVAL",
    "LISTENER_LIMIT",
    "GIVERAP_DATABASE_URL",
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

const handleError = async (error: unknown) => {
  if (error instanceof ZodError) {
    serverLogger.error("Validation error:", {
      issues: error.issues.map((issue) => ({
        path: issue.path,
        message: issue.message,
      })),
    });
  } else if (error instanceof Error) {
    serverLogger.error("[Worker Error]:", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    });
  } else {
    serverLogger.error("Unknown error:", error);
  }
};

let stopBackgroundJobs: (() => void) | null = null;

const gracefulShutdown = async (signal: string) => {
  serverLogger.info(`Received ${signal}. Starting graceful shutdown...`);
  try {
    if (stopBackgroundJobs) {
      stopBackgroundJobs();
      stopBackgroundJobs = null;
    }
    await closeSequelizeConnection();
    await closeGiverapConnection();
    serverLogger.info("Graceful shutdown completed");
    process.exit(0);
  } catch (error) {
    serverLogger.error("Error during graceful shutdown:", error);
    process.exit(1);
  }
};

const startWorker = async () => {
  try {
    validateEnv();
    await initSequelizeDatabase();
    await initGiverapDatabase();
    await initSuiEventListener();
    stopBackgroundJobs = initBackgroundJobs();

    serverLogger.info("Worker started successfully");
  } catch (error) {
    serverLogger.error("Worker failed to start:", error);
    if (error instanceof Error) {
      serverLogger.error("[startWorker]: ", error.stack);
    }
    process.exit(1);
  }
};

process.on("uncaughtException", async (error) => {
  serverLogger.error("Fatal: unhandled exception");
  await handleError(error);
  await gracefulShutdown("UNCAUGHT_EXCEPTION");
});

process.on("unhandledRejection", async (error) => {
  serverLogger.error("Fatal: unhandled rejection");
  await handleError(error);
  // Don't exit immediately for unhandled rejections
  // This allows the worker to continue running while logging the error
});

// Handle termination signals
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

startWorker();
