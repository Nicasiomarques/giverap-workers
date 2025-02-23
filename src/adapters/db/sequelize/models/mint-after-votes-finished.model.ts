import { DataTypes, Sequelize } from "sequelize";

import { BaseEventModel, initBaseEventModel } from "./base-event.model";

export class MintAfterVotesFinishedModel extends BaseEventModel {
  public wal_value!: number;
  public fee!: number;
  public protocol_fee!: number;
  public node_id!: string;
  public lst!: string;
  public wal_epoch!: number;
  public activation_epoch!: number;
  public nft_id!: string;
}

export const initMintAfterVotesFinishedModel = async (sequelize: Sequelize) => {
  MintAfterVotesFinishedModel.init(
    {
      wal_value: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      fee: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      protocol_fee: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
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
      nft_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "mint_after_votes_finished",
    },
  );

  // Inicializa o model base
  await initBaseEventModel(sequelize, "mint_after_votes_finished");
};
