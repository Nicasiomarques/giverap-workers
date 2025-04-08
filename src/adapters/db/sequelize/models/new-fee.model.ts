import { DataTypes, Model, Sequelize } from "sequelize";

import { NewFee } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class NewFeeModel extends Model<NewFee> {}

export const initNewFeeModel = async (sequelize: Sequelize) => {
  NewFeeModel.init(
    {
      ...baseEventProps,
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      mint: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      burn: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      transmute: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      protocol: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      wal_epoch: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "new_fee",
    },
  );
};
