import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class SyncExchangeRateModel extends BaseEventModel {
  public lst!: string;
  public wal_epoch!: number;
  public total_wal_value!: number;
  public lst_value!: number;
}

export const initSyncExchangeRateModel = async (sequelize: Sequelize) => {
  SyncExchangeRateModel.init(
    {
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

  await initBaseEventModel(sequelize, "sync_exchange_rate");
};
