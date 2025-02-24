import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class RevokeAdminModel {
  public address!: string;
}

export const initRevokeAdminModel = async (sequelize: Sequelize) => {
  RevokeAdminModel.init(
    {
      ...baseEventProps,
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
};
