import * as dotenv from "dotenv";
import * as winston from "winston";

dotenv.config();

export const serverLogger = winston.createLogger({
  level: "info",
  format: winston.format.simple(),
  defaultMeta: { service: "api" },
  transports: [
    new winston.transports.Console({
      level: process.env.NODE_ENV === "PRODUCTION" ? "info" : "debug",
    }),
  ],
});
