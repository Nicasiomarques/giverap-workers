import { DataTypes, Model, Sequelize } from "sequelize";

import { BurnBlizzardStakeNFT } from "@/src/core/domain/events/sui-event.contracts";

import { baseEventProps } from "../base-props";

export class BurnBlizzardStakeNFTModel extends Model<BurnBlizzardStakeNFT> {}

export const initBurnBlizzardStakeNFTModel = async (sequelize: Sequelize) => {
  BurnBlizzardStakeNFTModel.init(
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
    },
    {
      sequelize,
      tableName: "burn_tuskr_stake_nft",
    },
  );
};
