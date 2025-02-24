import { DataTypes, Sequelize } from "sequelize";
import { baseEventProps } from "../base-props";

export class AddNodeModel {
  public node_id!: string;
  public lst!: string;
  public wal_epoch!: number;
}

export const initAddNodeModel = async (sequelize: Sequelize) => {
  AddNodeModel.init(
    {
      ...baseEventProps,
      node_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lst: {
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
      tableName: "add_node",
    },
  );
};
