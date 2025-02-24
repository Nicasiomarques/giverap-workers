import { DataTypes, Model, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class StateModel extends Model {}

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
