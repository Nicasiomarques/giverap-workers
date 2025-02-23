import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class AddNodeModel extends BaseEventModel {
  public node_id!: string;
  public lst!: string;
  public wal_epoch!: number;
}

export const initAddNodeModel = async (sequelize: Sequelize) => {
  AddNodeModel.init(
    {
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

  await initBaseEventModel(sequelize, "add_node");
};
