import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class RemoveNodeModel extends BaseEventModel {
  public node_id!: string;
  public lst!: string;
  public wal_epoch!: number;
}

export const initRemoveNodeModel = async (sequelize: Sequelize) => {
  RemoveNodeModel.init(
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
      tableName: "remove_node",
    },
  );

  await initBaseEventModel(sequelize, "remove_node");
};
