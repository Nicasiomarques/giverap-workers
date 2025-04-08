import { DataTypes, Model, Sequelize } from "sequelize";

import { Pause } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class PauseModel extends Model<Pause> {}

export const initPauseModel = async (sequelize: Sequelize) => {
  PauseModel.init(
    {
      ...baseEventProps,
      typeName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      value: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "pause",
    },
  );
};
