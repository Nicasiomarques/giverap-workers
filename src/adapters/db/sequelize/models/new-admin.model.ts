import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class NewAdminModel {
  public address!: string;
}

export const initNewAdminModel = async (sequelize: Sequelize) => {
  NewAdminModel.init(
    {
      ...baseEventProps,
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
};
