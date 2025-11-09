import { GiverapProjectInfoRepository } from "@/src/ports/out/giverap-project-info";
import { GiverapProjectRepository } from "@/src/ports/out/giverap-project-repository";

type VerifyProjectApprovedDeps = {
  projectRepository: GiverapProjectRepository;
  projectInfoRepository: GiverapProjectInfoRepository;
};

type VerifyProjectArgs = {
  id: number;
  txDigest: string;
  sender: string;
  amount: string;
  timestampMs: number;
  receiver: string;
};

type VerifyProjectApprovedBuild = (deps: VerifyProjectApprovedDeps) => (args: VerifyProjectArgs) => Promise<boolean>;

export const verifyProjectApproved: VerifyProjectApprovedBuild = ({ projectRepository, projectInfoRepository }) => async (payload) => {
  const project = await projectRepository.findById(payload.id);
  if (!project) return false;

  const criteria = [
    project.status === "approved",
    !!project.reviewedAt,
    !!project.reviewerId,
  ]

  const isApproved = criteria.every(Boolean);

  if (!isApproved) return false;

  await projectInfoRepository.add({
    id: project.id,
    name: project.projectName,
    handle: project.handle,
    description: project.description,
    website: project.website,
    projectType: project.projectType,
    targetAudience: project.targetAudience,
    isMindshareApproved: project.requestMindshare,
    status: project.status,
    metadata: {
      // TODO: Validte if campaign amount paid corresponds plan. If not, return false and update project status to "rejected"
      payments: [
        {
          txDigest: payload.txDigest,
          receiver: payload.receiver,
          paidBy: payload.sender,
          amount: payload.amount,
          paidAt: payload.timestampMs,
        },
      ]
    }
  });

  return isApproved;
}