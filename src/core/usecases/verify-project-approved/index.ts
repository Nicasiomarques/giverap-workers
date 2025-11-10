import type { OnProjectApproved } from "@/src/core/usecases/on-project-approved";
import type * as repositories from "@/src/ports/out";
import plans from "./plans";

type VerifyProjectApprovedDeps = {
  projectRepository: repositories.GiverapProjectRepository;
  onProjectApproved: OnProjectApproved;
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

export const verifyProjectApproved: VerifyProjectApprovedBuild =
  ({ projectRepository, onProjectApproved }) =>
  async (payload) => {
    const project = await projectRepository.findById(payload.id);
    if (!project) return false;

    const isApproved = [project.status === "approved", !!project.reviewedAt, !!project.reviewerId].every(Boolean);
    if (!isApproved) return false;

    const plan = plans.find((p) => +payload.amount === p.amount);
    if (!plan) return false;

    await onProjectApproved({
      project,
      plan,
      payment: {
        txDigest: payload.txDigest,
        receiver: payload.receiver,
        paidBy: payload.sender,
        amount: payload.amount,
        paidAt: payload.timestampMs,
      },
    });

    return isApproved;
  };
