import { DataTypes, Model, Sequelize } from "sequelize";

import { StakedWalAdded } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class StakedWalAddedModel extends Model<StakedWalAdded> {}

export const initStakedWalAddedModel = async (sequelize: Sequelize) => {
  StakedWalAddedModel.init(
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
      value: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      idx: {
        type: DataTypes.STRING,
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
};
