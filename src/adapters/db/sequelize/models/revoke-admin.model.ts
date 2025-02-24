import { DataTypes, Model, Sequelize } from "sequelize";

import { RevokeAdmin } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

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
