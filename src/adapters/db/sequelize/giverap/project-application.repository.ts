import { ProjectApplication } from "@/src/core/domain/events/project-aplication";
import { GiverapProjectRepository } from "@/src/ports/out/giverap-project-repository";

import { ProjectApplicationModel } from "./project-application.model";

export const projectApplicationRepository = (): GiverapProjectRepository => {
  const findById: GiverapProjectRepository["findById"] = async (id) => {
    const project = await ProjectApplicationModel.findOne({ where: { id } });

    if (!project) return null;

    return project.toJSON() as unknown as ProjectApplication;
  };

  return {
    findById,
  };
};
