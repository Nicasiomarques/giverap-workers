import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class StakedWalAddedModel extends BaseEventModel {
  public node_id!: string;
  public lst!: string;
  public staked_wal!: string;
  public activation_epoch!: number;
  public value!: number;
  public idx!: number;
  public wal_epoch!: number;
  public joined!: boolean;
}

export const initStakedWalAddedModel = async (sequelize: Sequelize) => {
  StakedWalAddedModel.init(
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
      value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      idx: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      wal_epoch: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      joined: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "staked_wal_added",
    },
  );

  await initBaseEventModel(sequelize, "staked_wal_added");
};
