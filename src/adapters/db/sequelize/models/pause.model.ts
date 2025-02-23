import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class PauseModel extends BaseEventModel {
  public typeName!: string;
  public value!: number;
}

export const initPauseModel = async (sequelize: Sequelize) => {
  PauseModel.init(
    {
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

  await initBaseEventModel(sequelize, "pause");
};
