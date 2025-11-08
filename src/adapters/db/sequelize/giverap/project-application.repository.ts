import { ProjectApplicationModel } from "./project-application.model";

import { GiverapProjectRepository } from "@/src/ports/out/giverap-project-repository";

export const projectApplicationRepository = (): GiverapProjectRepository => {
  const findById: GiverapProjectRepository["findById"] = async (id) => {
    const project = await ProjectApplicationModel.findOne({ where: { id } });

    if (!project) return null;

    const { id: projectId, status } = project.get();

    return {
      id: Number(projectId),
      status,
    };
  };

  return {
    findById,
  };
};

