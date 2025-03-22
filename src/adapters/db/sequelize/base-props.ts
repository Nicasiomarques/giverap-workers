import { DataTypes } from "sequelize";

export const baseEventProps = {
  eventSeq: {
    type: DataTypes.STRING,
    allowNull: false,
    primaryKey: true,
  },
  txDigest: {
    type: DataTypes.STRING,
    allowNull: false,
    primaryKey: true,
  },
  sender: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  timestampMs: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  bcs: {
    type: DataTypes.STRING,
    allowNull: false,
  },
};
