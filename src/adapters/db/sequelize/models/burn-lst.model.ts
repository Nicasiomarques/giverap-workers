import { DataTypes, Model, Sequelize } from "sequelize";

import { BurnLst } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class BurnLstModel extends Model<BurnLst> {}

export const initBurnLstModel = async (sequelize: Sequelize) => {
  BurnLstModel.init(
    {
      ...baseEventProps,
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      wal_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      lst_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      fee: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      protocol_fee: {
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
      tableName: "burn_lst",
    },
  );
};
