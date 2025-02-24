import { DataTypes, Sequelize, Model } from "sequelize";
import { baseEventProps } from "../base-props";
import { SyncExchangeRate } from "@/src/core/domain/events/sui-event.contracts";

export class SyncExchangeRateModel extends Model<SyncExchangeRate> {}

export const initSyncExchangeRateModel = async (sequelize: Sequelize) => {
  SyncExchangeRateModel.init(
    {
      ...baseEventProps,
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      wal_epoch: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      total_wal_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      lst_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "sync_exchange_rate",
    },
  );
};
