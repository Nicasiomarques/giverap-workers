import { DataTypes, Model, Sequelize } from "sequelize";

import { SuiCursor } from "@/src/ports/out/cursor-repository";

import { baseEventProps } from "../base-props";

export class StateModel extends Model<SuiCursor> {}

export const initStateModel = async (sequelize: Sequelize) => {
  StateModel.init(
    {
      eventSeq: {
        ...baseEventProps.eventSeq,
        primaryKey: false,
      },
      txDigest: {
        ...baseEventProps.txDigest,
        primaryKey: false,
      },
      type: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
      },
    },
    {
      sequelize,
      tableName: "state",
    },
  );
};
