import { serverLogger } from "@/src/adapters/logging";
import { GiverapLoyaltyProgramRepository } from "@/src/ports/out/giverap-loyalty-program";

import { LoyaltyProgramModel } from "../giverap/loyalty-program.model";
import { InferCreationAttributes } from "sequelize";

export const loyaltyProgramRepository = (): GiverapLoyaltyProgramRepository => {
  const add: GiverapLoyaltyProgramRepository["add"] = async (params) => {
    await LoyaltyProgramModel.create(params as InferCreationAttributes<LoyaltyProgramModel>);
    serverLogger.info(
      `[LoyaltyProgramRepository] Added loyalty program for project ${params.projectId ?? "unknown"}.`,
    );
  };

  return {
    add,
  };
};

