import { DataTypes, Sequelize } from "sequelize";
import { baseEventProps } from "../base-props";

export class UnpauseModel {
  public typeName!: string;
  public value!: number;
}

export const initUnpauseModel = async (sequelize: Sequelize) => {
  UnpauseModel.init(
    {
      ...baseEventProps,
      typeName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      value: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "unpause",
    },
  );
};
