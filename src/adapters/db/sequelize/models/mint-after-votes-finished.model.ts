import { DataTypes, Sequelize, Model } from "sequelize";

import { baseEventProps } from "../base-props";
import { MintAfterVotesFinished } from "@/src/core/domain/events/sui-event.contracts";

export class MintAfterVotesFinishedModel extends Model<MintAfterVotesFinished> {}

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
