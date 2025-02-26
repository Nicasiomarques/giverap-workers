import { DataTypes } from "sequelize";

export const baseEventProps = {
  txDigest: {
    type: DataTypes.STRING,
    allowNull: false,
    primaryKey: true,
  },
  eventSeq: {
    type: DataTypes.STRING,
    allowNull: false,
    primaryKey: true,
  },
};
