import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  Sequelize,
} from "sequelize";

export class ProjectApplicationModel extends Model<
  InferAttributes<ProjectApplicationModel>,
  InferCreationAttributes<ProjectApplicationModel>
> {
  declare id: CreationOptional<number>;
  declare userId: number | null;
  declare projectName: string | null;
  declare handle: string | null;
  declare description: string | null;
  declare website: string | null;
  declare projectType: string | null;
  declare targetAudience: string | null;
  declare goals: unknown;
  declare twitterFollowers: number | null;
  declare communitySize: number | null;
  declare achievements: string | null;
  declare requestMindshare: boolean | null;
  declare mindshareJustification: string | null;
  declare plannedLoyaltyPrograms: string | null;
  declare status: 'pending' | 'approved' | 'rejected' | null;
  declare submittedAt: Date | null;
  declare reviewedAt: Date | null;
  declare rejectionReason: string | null;
  declare rejectionDetails: string | null;
  declare version: number | null;
  declare reviewerId: number | null;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

export const initProjectApplicationModel = async (sequelize: Sequelize) => {
  ProjectApplicationModel.init(
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      projectName: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      handle: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      website: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      projectType: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      targetAudience: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      goals: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      twitterFollowers: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      communitySize: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      achievements: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      requestMindshare: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      mindshareJustification: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      plannedLoyaltyPrograms: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      submittedAt: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      reviewedAt: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      rejectionReason: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      rejectionDetails: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      version: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      reviewerId: { 
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      createdAt: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      updatedAt: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: "project_applications",
      timestamps: true,
    },
  );
};
