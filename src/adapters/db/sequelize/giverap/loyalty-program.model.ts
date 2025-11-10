import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  Sequelize,
} from "sequelize";

export class LoyaltyProgramModel extends Model<
  InferAttributes<LoyaltyProgramModel>,
  InferCreationAttributes<LoyaltyProgramModel>
> {
  declare id: CreationOptional<number>;
  declare projectId: number;
  declare name: string | null;
  declare description: string | null;
  declare isActive: boolean | null;
  declare startDate: Date | null;
  declare endDate: Date | null;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare metadata: Record<string, unknown> | null;
  declare categoryId: number | null;
  declare maxParticipants: number | null;
  declare maxRewardsPerUser: number | null;
  declare requiredReputation: number | null;
  declare rewardAmount: number | null;
  declare rewardType: string | null;
}

export const initLoyaltyProgramModel = async (sequelize: Sequelize) => {
  LoyaltyProgramModel.init(
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      projectId: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      name: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      startDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      endDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      metadata: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      categoryId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      maxParticipants: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      maxRewardsPerUser: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      requiredReputation: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      rewardAmount: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      rewardType: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: "loyalty_programs",
      timestamps: true,
    },
  );
};




