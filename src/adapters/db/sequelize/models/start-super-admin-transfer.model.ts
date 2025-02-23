import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class StartSuperAdminTransferModel extends BaseEventModel {
  public new_admin!: string;
  public start!: number;
}

export const initStartSuperAdminTransferModel = async (
  sequelize: Sequelize,
) => {
  StartSuperAdminTransferModel.init(
    {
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

  await initBaseEventModel(sequelize, "start_super_admin_transfer");
};
