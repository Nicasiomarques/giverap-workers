import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class BurnLstModel {
  public lst!: string;
  public wal_value!: number;
  public lst_value!: number;
  public fee!: number;
  public protocol_fee!: number;
  public wal_epoch!: number;
}

export const initBurnLstModel = async (sequelize: Sequelize) => {
  BurnLstModel.init(
    {
      ...baseEventProps,
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      wal_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      lst_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      fee: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      protocol_fee: {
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
      tableName: "burn_lst",
    },
  );
};
