import { DataTypes, Model, Sequelize } from "sequelize";

import { FinishSuperAdminTransfer } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class FinishSuperAdminTransferModel extends Model<FinishSuperAdminTransfer> {}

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
