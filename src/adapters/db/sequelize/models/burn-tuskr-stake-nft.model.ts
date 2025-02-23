import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class BurnTuskrStakeNFTModel extends BaseEventModel {
  public node_id!: string;
  public lst!: string;
  public wal_epoch!: number;
  public activation_epoch!: number;
  public wal_value!: number;
  public lst_value!: number;
  public nft_id!: string;
}

export const initBurnTuskrStakeNFTModel = async (sequelize: Sequelize) => {
  BurnTuskrStakeNFTModel.init(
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
      activation_epoch: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      wal_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      lst_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      nft_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "burn_tuskr_stake_nft",
    },
  );

  await initBaseEventModel(sequelize, "burn_tuskr_stake_nft");
};
