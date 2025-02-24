import { DataTypes, Model, Sequelize } from "sequelize";

import { Mint } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class MintModel extends Model<Mint> {}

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
