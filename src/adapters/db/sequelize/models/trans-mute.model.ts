import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class TransmuteModel extends BaseEventModel {
  public from_lst!: string;
  public to_lst!: string;
  public from_value!: number;
  public to_value!: number;
  public wal_value!: number;
  public wal_epoch!: number;
  public fee!: number;
  public protocol_fee!: number;
}

export const initTransmuteModel = async (sequelize: Sequelize) => {
  TransmuteModel.init(
    {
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

  // Inicializa o model base
  await initBaseEventModel(sequelize, "transmute");
};
