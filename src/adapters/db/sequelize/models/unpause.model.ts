import { DataTypes, Sequelize, Model } from "sequelize";
import { baseEventProps } from "../base-props";
import { Unpause } from "@/src/core/domain/events/sui-event.contracts";

export class UnpauseModel extends Model<Unpause> {}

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
