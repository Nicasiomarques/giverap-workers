import "dotenv/config";
import "module-alias/register";

import { ZodError } from "zod";

import {
  closeSequelizeConnection,
  initSequelizeDatabase,
} from "./adapters/db/sequelize";
import { startServer } from "./adapters/http/express/server";
import { serverLogger } from "./adapters/logging";

const validateEnv = () => {
  const requiredEnvVars = ["DATABASE_URL", "PORT"];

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
    serverLogger.error("[API Error]:", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    });
  } else {
    serverLogger.error("Unknown error:", error);
  }
};

const gracefulShutdown = async (signal: string) => {
  serverLogger.info(`Received ${signal}. Starting graceful shutdown...`);
  try {
    await closeSequelizeConnection();
    serverLogger.info("Graceful shutdown completed");
    process.exit(0);
  } catch (error) {
    serverLogger.error("Error during graceful shutdown:", error);
    process.exit(1);
  }
};

const startApi = async () => {
  try {
    validateEnv();
    await initSequelizeDatabase();
    await startServer();
    serverLogger.info("API server started successfully");
  } catch (error) {
    serverLogger.error("API server failed to start:", error);
    if (error instanceof Error) {
      serverLogger.error("[startApi]: ", error.stack);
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
});

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

startApi();
