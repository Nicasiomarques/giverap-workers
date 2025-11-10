import { Sequelize } from "sequelize";

import { serverLogger } from "@/src/adapters/logging";

import { initLoyaltyProgramModel } from "./loyalty-program.model";
import { initProjectApplicationModel } from "./project-application.model";
import { initProjectInfoModel } from "./project-info.model";

const GIVERAP_DATABASE_URL = process.env.GIVERAP_DATABASE_URL;

let giverapSequelize: Sequelize | null = null;

export const initGiverapDatabase = async () => {
  if (giverapSequelize) return giverapSequelize;

  if (!GIVERAP_DATABASE_URL) {
    const message = "No Giverap database url set";
    serverLogger.error(`[GiverapDB] ${message}`);
    throw new Error(message);
  }

  serverLogger.info("[GiverapDB] Initializing Sequelize instance...");

  giverapSequelize = new Sequelize(GIVERAP_DATABASE_URL, {
    dialect: "postgres",
    logging: false,
    pool: {
      max: 5,
      min: 0,
      idle: 10000,
    },
  });

  try {
    await giverapSequelize.authenticate();
    await initProjectApplicationModel(giverapSequelize);
    await initProjectInfoModel(giverapSequelize);
    await initLoyaltyProgramModel(giverapSequelize);
    serverLogger.info("[GiverapDB] Connection established successfully.");
  } catch (error) {
    serverLogger.error("[GiverapDB] Unable to connect to the database.", error);
    await giverapSequelize.close().catch(() => undefined);
    giverapSequelize = null;
    throw error;
  }

  return giverapSequelize;
};

export const getGiverapConnection = () => {
  if (!giverapSequelize) {
    void initGiverapDatabase();
  }

  return giverapSequelize;
};

export const closeGiverapConnection = async () => {
  if (!giverapSequelize) return;

  try {
    await giverapSequelize.close();
    serverLogger.info("[GiverapDB] Sequelize connection closed successfully.");
  } catch (error) {
    serverLogger.error("[GiverapDB] Error while closing Sequelize connection.", error);
    throw error;
  } finally {
    giverapSequelize = null;
  }
};

