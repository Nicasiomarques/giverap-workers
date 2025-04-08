import { DataTypes, Model, Sequelize } from "sequelize";

import { NewLST } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class NewLSTModel extends Model<NewLST> {}

export const initNewLSTModel = async (sequelize: Sequelize) => {
  NewLSTModel.init(
    {
      ...baseEventProps,
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      inner_state: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      state: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      metadata: {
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
      tableName: "new_lst",
    },
  );
};
