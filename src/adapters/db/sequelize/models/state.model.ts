import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class StateModel {
  public type!: string;
}

export const initStateModel = async (sequelize: Sequelize) => {
  StateModel.init(
    {
      ...baseEventProps,
      type: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      }
    },
    {
      sequelize,
      tableName: "state",
    },
  );
};
