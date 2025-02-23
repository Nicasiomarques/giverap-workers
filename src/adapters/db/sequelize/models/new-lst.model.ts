import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class NewLSTModel extends BaseEventModel {
  public lst!: string;
  public inner_state!: string;
  public state!: string;
  public metadata!: string;
  public wal_epoch!: number;
}

export const initNewLSTModel = async (sequelize: Sequelize) => {
  NewLSTModel.init(
    {
      lst: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      inner_state: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      state: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      metadata: {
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
      tableName: "new_lst",
    },
  );

  await initBaseEventModel(sequelize, "new_lst");
};
