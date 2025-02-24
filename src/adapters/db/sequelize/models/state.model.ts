import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class StateModel extends BaseEventModel {
  public type!: string;
}

export const initStateModel = async (sequelize: Sequelize) => {
  StateModel.init(
    {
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

  await initBaseEventModel(sequelize, "state");
};
