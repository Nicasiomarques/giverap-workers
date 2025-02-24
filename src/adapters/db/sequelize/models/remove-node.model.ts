import { DataTypes, Model, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";
import { RemoveNode } from "@/src/core/domain/events/sui-event.contracts";

export class RemoveNodeModel extends Model<RemoveNode>{}

export const initRemoveNodeModel = async (sequelize: Sequelize) => {
  RemoveNodeModel.init(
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
      tableName: "remove_node",
    },
  );
};
