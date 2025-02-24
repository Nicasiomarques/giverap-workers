import { DataTypes, Sequelize, Model } from "sequelize";

import { baseEventProps } from "../base-props";
import { StartSuperAdminTransfer } from "@/src/core/domain/events/sui-event.contracts";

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
