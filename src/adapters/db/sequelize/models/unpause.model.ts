import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class UnpauseModel extends BaseEventModel {
  public typeName!: string;
  public value!: number;
}

export const initUnpauseModel = async (sequelize: Sequelize) => {
  UnpauseModel.init(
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
      tableName: "unpause",
    },
  );

  await initBaseEventModel(sequelize, "unpause");
};
