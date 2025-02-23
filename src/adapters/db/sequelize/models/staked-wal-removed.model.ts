import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class StakedWalRemovedModel extends BaseEventModel {
  public node_id!: string;
  public lst!: string;
  public staked_wal!: string;
  public activation_epoch!: number;
  public split!: boolean;
  public principal!: number;
  public total_wal_value!: number;
  public wal_epoch!: number;
}

export const initStakedWalRemovedModel = async (sequelize: Sequelize) => {
  StakedWalRemovedModel.init(
    {
      node_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      staked_wal: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      activation_epoch: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      split: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      principal: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      total_wal_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      wal_epoch: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "staked_wal_removed",
    },
  );

  // Inicializa o model base
  await initBaseEventModel(sequelize, "staked_wal_removed");
};
