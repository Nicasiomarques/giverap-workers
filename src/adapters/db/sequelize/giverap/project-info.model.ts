import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  Sequelize,
} from "sequelize";

export class ProjectInfoModel extends Model<
  InferAttributes<ProjectInfoModel>,
  InferCreationAttributes<ProjectInfoModel>
> {
  declare id: CreationOptional<number>;
  declare name: string | null;
  declare handle: string | null;
  declare description: string | null;
  declare website: string | null;
  declare profileImageUrl: string | null;
  declare bannerImageUrl: string | null;
  declare isMindshareApproved: boolean | null;
  declare status: string | null;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare categoryId: number | null;
  declare discord: string | null;
  declare ecosystemId: number | null;
  declare isVerified: boolean | null;
  declare logo: string | null;
  declare metadata: Record<string, unknown> | null;
  declare mindshareShare: string | null;
  declare monthlyActiveUsers: number | null;
  declare projectType: string | null;
  declare targetAudience: string | null;
  declare totalDistributed: number | null;
  declare totalReputation: number | null;
  declare twitter: string | null;
}

export const initProjectInfoModel = async (sequelize: Sequelize) => {
  ProjectInfoModel.init(
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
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
      profileImageUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      bannerImageUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      isMindshareApproved: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      status: {
        type: DataTypes.TEXT,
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
      categoryId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      discord: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ecosystemId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      isVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      logo: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      metadata: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      mindshareShare: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      monthlyActiveUsers: {
        type: DataTypes.BIGINT,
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
      totalDistributed: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      totalReputation: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      twitter: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: "project_info",
      timestamps: true,
    },
  );
};


