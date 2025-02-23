import { DataTypes, Model, Sequelize } from "sequelize";

export class BaseEventModel extends Model {
  public txDigest!: string;
  public eventSeq!: string;
  public created_at!: Date;
  public updated_at!: Date;
}

export const initBaseEventModel = async (
  sequelize: Sequelize,
  tableName: string,
) => {
  BaseEventModel.init(
    {
      txDigest: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
      },
      eventSeq: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName,
      createdAt: "created_at",
      updatedAt: "updated_at",
      timestamps: true,
    },
  );
};
