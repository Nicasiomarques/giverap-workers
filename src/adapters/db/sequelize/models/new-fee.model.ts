import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class NewFeeModel extends BaseEventModel {
  public lst!: string;
  public mint!: number;
  public burn!: number;
  public transmute!: number;
  public protocol!: number;
  public wal_epoch!: number;
}

export const initNewFeeModel = async (sequelize: Sequelize) => {
  NewFeeModel.init(
    {
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      mint: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      burn: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      transmute: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      protocol: {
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
      tableName: "new_fee",
    },
  );

  await initBaseEventModel(sequelize, "new_fee");
};
