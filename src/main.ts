import "module-alias/register";
import "dotenv/config";

import { serverLogger } from "./adapters/logging";

process.on("uncaughtException", (err) => {
  serverLogger.info("unhandled exception:", err.stack);
  //process.exit(1);
});

// Captures unhandled rejected promises
process.on("unhandledRejection", (reason, promise) => {
  serverLogger.info("unhandled rejected promises:", promise, "reason:", reason);
  //process.exit(1);
});

import "@/src/adapters/http/fastify";
import "@/src/adapters/http/grahphql";
