import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class RevokeAdminModel extends BaseEventModel {
  public address!: string;
}

export const initRevokeAdminModel = async (sequelize: Sequelize) => {
  RevokeAdminModel.init(
    {
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "revoke_admin",
    },
  );

  await initBaseEventModel(sequelize, "revoke_admin");
};
