import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class FinishSuperAdminTransferModel extends BaseEventModel {
  public address!: string;
}

export const initFinishSuperAdminTransferModel = async (
  sequelize: Sequelize,
) => {
  FinishSuperAdminTransferModel.init(
    {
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

  await initBaseEventModel(sequelize, "finish_super_admin_transfer");
};
