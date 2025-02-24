import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class PauseModel {
  public typeName!: string;
  public value!: number;
}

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
