import { Model, ModelStatic } from "sequelize";

import { serverLogger } from "@/src/adapters/logging";

export const genericEventSave =
  <T extends Model>(Model: ModelStatic<T>) =>
  async (data: any) => {
    serverLogger.log("Before save event...........", JSON.stringify(data));
    await Model.create(data).catch((error) => {
      if (error.name === "SequelizeUniqueConstraintError") {
        serverLogger.warn("[genericEventSave]: Record Ignored:", error.message);
        return;
      }
      throw error;
    });
  };
