import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class StartSuperAdminTransferModel {
  public new_admin!: string;
  public start!: number;
}

export const initStartSuperAdminTransferModel = async (
  sequelize: Sequelize,
) => {
  StartSuperAdminTransferModel.init(
    {
      ...baseEventProps,
      new_admin: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      start: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "start_super_admin_transfer",
    },
  );
};
