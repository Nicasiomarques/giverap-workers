import { GiverapProjectRepository } from "@/src/ports/out/giverap-project-repository";
import { ProjectApplication } from "../../domain/events/project-aplication";

type VerifyProjectApprovedDeps = {
  projectRepository: GiverapProjectRepository;
};

type VerifyProjectApprovedArgs = {
  note: string | null | undefined;
};

export const verifyProjectApproved =
  ({ projectRepository }: VerifyProjectApprovedDeps) =>
    async ({ note }: VerifyProjectApprovedArgs): Promise<boolean> => {
      if (!note) return false;

      let parsedPayload: ProjectApplication;

      try {
        parsedPayload = JSON.parse(note);
      } catch (error) {
        return false;
      }

      if (!parsedPayload?.id) return false;

      const project = await projectRepository.findById(parsedPayload.id);

      if (!project) return false;

      const criteria = [
        project.status === "approved",
        !!project.reviewedAt,
        !!project.reviewerId,
      ]

      return criteria.every(Boolean);
    };