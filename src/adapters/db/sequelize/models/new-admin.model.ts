import { DataTypes, Model, Sequelize } from "sequelize";

import { NewAdmin } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class NewAdminModel extends Model<NewAdmin> {}

export const initNewAdminModel = async (sequelize: Sequelize) => {
  NewAdminModel.init(
    {
      ...baseEventProps,
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "new_admin",
    },
  );
};
