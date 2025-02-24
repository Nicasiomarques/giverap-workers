import { DataTypes, Model, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";
import { RevokeAdmin } from "@/src/core/domain/events/sui-event.contracts";

export class RevokeAdminModel extends Model<RevokeAdmin> {}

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
