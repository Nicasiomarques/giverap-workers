import { ProjectInfo } from "@/src/core/domain/events/project-info";
import { GiverapProjectInfoRepository } from "@/src/ports/out/giverap-project-info";

import { ProjectInfoModel } from "../giverap/project-info.model";

export const projectInfoRepository = (): GiverapProjectInfoRepository => {
  const update: GiverapProjectInfoRepository["update"] = async (id, params) => {
    await ProjectInfoModel.update(params, { where: { id } });
  };

  const findById: GiverapProjectInfoRepository["findById"] = async (id) => {
    const projectInfo = await ProjectInfoModel.findByPk(id);

    if (!projectInfo) return null;

    return projectInfo.toJSON() as unknown as ProjectInfo;
  };

  const add: GiverapProjectInfoRepository["add"] = async (params) => {
    await ProjectInfoModel.create(params);
  };

  return {
    update,
    findById,
    add,
  };
};