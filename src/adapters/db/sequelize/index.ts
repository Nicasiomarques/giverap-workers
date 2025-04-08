import { Sequelize } from "sequelize";

import { serverLogger } from "@/src/adapters/logging";

import { initAddNodeModel } from "./models/add-node.model";
import { initBurnLstModel } from "./models/burn-lst.model";
import { initBurnBlizzardStakeNFTModel } from "./models/burn-tuskr-stake-nft.model";
import { initFinishSuperAdminTransferModel } from "./models/finish-super-admin-transfer.model";
import { initMintModel } from "./models/mint.model";
import { initMintAfterVotesFinishedModel } from "./models/mint-after-votes-finished.model";
import { initNewAdminModel } from "./models/new-admin.model";
import { initNewFeeModel } from "./models/new-fee.model";
import { initNewLSTModel } from "./models/new-lst.model";
import { initPauseModel } from "./models/pause.model";
import { initRemoveNodeModel } from "./models/remove-node.model";
import { initRevokeAdminModel } from "./models/revoke-admin.model";
import { initStakedWalAddedModel } from "./models/staked-wal-added.model";
import { initStakedWalRemovedModel } from "./models/staked-wal-removed.model";
import { initStartSuperAdminTransferModel } from "./models/start-super-admin-transfer.model";
import { initStateModel } from "./models/state.model";
import { initSyncExchangeRateModel } from "./models/sync-exchange-rate.model";
import { initTransmuteModel } from "./models/transmute.model";
import { initUnpauseModel } from "./models/unpause.model";

const DATABASE_URL = process.env.DATABASE_URL;
export let sequelize: Sequelize | null = null;

export const initSequelizeDatabase = async () => {
  if (sequelize) return sequelize;

  if (!DATABASE_URL) throw new Error("No Database Url set");

  serverLogger.info("Initializing Sequelize instance...");
  sequelize = new Sequelize(DATABASE_URL, {
    dialect: "postgres",
    logging: false,
    pool: {
      max: 10,
      min: 0,
      idle: 10000,
    },
  });

  try {
    await sequelize.authenticate();

    await initStartSuperAdminTransferModel(sequelize);
    await initFinishSuperAdminTransferModel(sequelize);
    await initNewAdminModel(sequelize);
    await initRevokeAdminModel(sequelize);
    await initNewLSTModel(sequelize);
    await initMintModel(sequelize);
    await initMintAfterVotesFinishedModel(sequelize);
    await initBurnBlizzardStakeNFTModel(sequelize);
    await initBurnLstModel(sequelize);
    await initTransmuteModel(sequelize);
    await initPauseModel(sequelize);
    await initUnpauseModel(sequelize);
    await initNewFeeModel(sequelize);
    await initAddNodeModel(sequelize);
    await initRemoveNodeModel(sequelize);
    await initSyncExchangeRateModel(sequelize);
    await initStakedWalAddedModel(sequelize);
    await initStakedWalRemovedModel(sequelize);
    await initStateModel(sequelize);
    await sequelize.sync({ alter: true });
    serverLogger.info("Database connection has been established successfully.");
  } catch (error) {
    serverLogger.error("Unable to connect to the database:", error);
    throw error;
  }
  return sequelize;
};

export const getConnection = () => {
  if (!sequelize) initSequelizeDatabase();

  return sequelize;
};

export const closeSequelizeConnection = async () => {
  if (!sequelize) return;

  try {
    await sequelize.close();
    serverLogger.info("Sequelize connection closed successfully.");
  } catch (error) {
    if (error instanceof Error) {
      serverLogger.error("[closeSequelizeConnection]: ", error.stack);
    }
    serverLogger.error("Error while closing Sequelize connection:", error);
    throw error;
  }
};
