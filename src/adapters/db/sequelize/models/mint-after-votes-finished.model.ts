import { DataTypes, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export class MintAfterVotesFinishedModel {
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
      ...baseEventProps,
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
};
