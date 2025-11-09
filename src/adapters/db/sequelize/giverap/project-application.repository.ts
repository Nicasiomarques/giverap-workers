import { ProjectApplicationModel } from "./project-application.model";

import { GiverapProjectRepository, ProjectApprovalRecord } from "@/src/ports/out/giverap-project-repository";

export const projectApplicationRepository = (): GiverapProjectRepository => {
  const findById: GiverapProjectRepository["findById"] = async (id) => {
    const project = await ProjectApplicationModel.findOne({ where: { id } });

    if (!project) return null;

    const { id: projectId, status, reviewedAt, reviewerId } = project.get() as unknown as ProjectApprovalRecord;

    return {
      id: Number(projectId),
      status: status ?? "pending",
      reviewedAt: reviewedAt ?? ""  as string,
      reviewerId: reviewerId ?? 0,
    };
  };

  return {
    findById,
  };
};

