import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class MintModel {
  public wal_value!: number;
  public lst_value!: number;
  public fee!: number;
  public protocol_fee!: number;
  public node_id!: string;
  public lst!: string;
  public wal_epoch!: number;
}

export const initMintModel = async (sequelize: Sequelize) => {
  MintModel.init(
    {
      ...baseEventProps,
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
      node_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      wal_epoch: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "mint",
    },
  );
};
