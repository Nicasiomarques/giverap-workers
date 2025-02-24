import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class FinishSuperAdminTransferModel {
  public address!: string;
}

export const initFinishSuperAdminTransferModel = async (
  sequelize: Sequelize,
) => {
  FinishSuperAdminTransferModel.init(
    {
      ...baseEventProps,
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "finish_super_admin_transfer",
    },
  );
};
