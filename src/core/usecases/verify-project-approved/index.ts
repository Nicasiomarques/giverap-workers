import { GiverapProjectRepository } from "@/src/ports/out/giverap-project-repository";

type VerifyProjectApprovedDeps = {
  projectRepository: GiverapProjectRepository;
};

type VerifyProjectApprovedBuild = (deps: VerifyProjectApprovedDeps) => (note: { id: number }) => Promise<boolean>;

export const verifyProjectApproved: VerifyProjectApprovedBuild = ({ projectRepository }) => async (note) => {
  const project = await projectRepository.findById(note.id);
  if (!project) return false;

  const criteria = [
    project.status === "approved",
    !!project.reviewedAt,
    !!project.reviewerId,
  ]

  return criteria.every(Boolean);
};