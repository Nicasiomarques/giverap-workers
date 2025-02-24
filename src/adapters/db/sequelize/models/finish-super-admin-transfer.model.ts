import { DataTypes, Sequelize, Model } from "sequelize";

import { baseEventProps } from "../base-props";
import { FinishSuperAdminTransfer } from "@/src/core/domain/events/sui-event.contracts";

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
