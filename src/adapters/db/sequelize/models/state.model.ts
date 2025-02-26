import { DataTypes, Model, Sequelize } from "sequelize";

import { SuiCursor } from "@/src/ports/out/cursor-repository";

import { baseEventProps } from "../base-props";

export class StateModel extends Model<SuiCursor> {}

export const initStateModel = async (sequelize: Sequelize) => {
  StateModel.init(
    {
      ...baseEventProps,
      type: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      sequelize,
      tableName: "state",
    },
  );
};
