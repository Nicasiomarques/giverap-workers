import { Model, ModelStatic } from "sequelize";

import { serverLogger } from "@/src/adapters/logging";

export const genericEventSave =
  <T extends Model>(Model: ModelStatic<T>) =>
  async (data: any) => {
    await Model.create(data, { fields: ["eventSeq", "txDigest"] }).catch(
      (error) => {
        if (error.name === "SequelizeUniqueConstraintError") {
          serverLogger.warn(
            `[genericEventSave]: [${Model.name}] Record Ignored: `,
            error,
          );
          return;
        }
        throw error;
      },
    );
  };
