import { GiverapProjectInfoRepository } from "@/src/ports/out/giverap-project-info";

import { ProjectInfoModel } from "../giverap/project-info.model";

export const projectInfoRepository = (): GiverapProjectInfoRepository => {
  const update: GiverapProjectInfoRepository["update"] = async (id, params) => {
    await ProjectInfoModel.update(params, { where: { id } });
  };

  const add: GiverapProjectInfoRepository["add"] = async (params) => {
    await ProjectInfoModel.create(params);
  };

  return {
    update,
    add,
  };
};