import { DataTypes, Model, Sequelize } from "sequelize";

import { BurnTuskrStakeNFT } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class BurnTuskrStakeNFTModel extends Model<BurnTuskrStakeNFT> {}

export const initBurnTuskrStakeNFTModel = async (sequelize: Sequelize) => {
  BurnTuskrStakeNFTModel.init(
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
};
