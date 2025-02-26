import { DataTypes, Model, Sequelize } from "sequelize";

import { Transmute } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class TransmuteModel extends Model<Transmute> {}

export const initTransmuteModel = async (sequelize: Sequelize) => {
  TransmuteModel.init(
    {
      ...baseEventProps,
      from_lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      to_lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      from_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      to_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      wal_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      wal_epoch: {
        type: DataTypes.INTEGER,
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
    },
    {
      sequelize,
      tableName: "transmute",
    },
  );
};
