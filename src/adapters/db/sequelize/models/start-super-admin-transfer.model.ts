import { DataTypes, Model, Sequelize } from "sequelize";

import { StartSuperAdminTransfer } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class StartSuperAdminTransferModel extends Model<StartSuperAdminTransfer> {}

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
