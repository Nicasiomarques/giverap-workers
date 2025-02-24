import { DataTypes, Model, Sequelize } from "sequelize";
import { baseEventProps } from "../base-props";
import { AddNode } from "@/src/core/domain/events/sui-event.contracts";

export class AddNodeModel extends Model<AddNode> {}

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
