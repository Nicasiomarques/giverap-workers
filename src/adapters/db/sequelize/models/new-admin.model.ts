import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class NewAdminModel extends BaseEventModel {
  public address!: string;
}

export const initNewAdminModel = async (sequelize: Sequelize) => {
  NewAdminModel.init(
    {
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "new_admin",
    },
  );

  // Inicializa o model base
  await initBaseEventModel(sequelize, "new_admin");
};
