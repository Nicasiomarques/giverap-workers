import { DataTypes, Model, Sequelize } from "sequelize";

import { StakedWalRemoved } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class StakedWalRemovedModel extends Model<StakedWalRemoved> {}

export const initStakedWalRemovedModel = async (sequelize: Sequelize) => {
  StakedWalRemovedModel.init(
    {
      ...baseEventProps,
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
};
