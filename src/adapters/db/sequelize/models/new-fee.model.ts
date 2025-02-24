import { DataTypes, Model, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";
import { NewFee } from "@/src/core/domain/events/sui-event.contracts";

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
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      burn: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      transmute: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      protocol: {
        type: DataTypes.BIGINT,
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
