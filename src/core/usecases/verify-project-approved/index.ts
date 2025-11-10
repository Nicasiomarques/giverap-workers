import type { RegisterProjectPayment } from "@/src/core/usecases/on-project-approved";
import type * as repositories from "@/src/ports/out";
import plans from "./plans";

type RegisterPaymentForApprovedProjectDeps = {
  projectRepository: repositories.GiverapProjectRepository;
  registerProjectPayment: RegisterProjectPayment;
};

type RegisterPaymentForApprovedProjectArgs = {
  id: number;
  txDigest: string;
  sender: string;
  amount: string;
  timestampMs: number;
  receiver: string;
};

type RegisterPaymentForApprovedProjectBuild = (
  deps: RegisterPaymentForApprovedProjectDeps,
) => (args: RegisterPaymentForApprovedProjectArgs) => Promise<boolean>;

export const registerPaymentForApprovedProject: RegisterPaymentForApprovedProjectBuild =
  ({ projectRepository, registerProjectPayment }) =>
  async (payload) => {
    const project = await projectRepository.findById(payload.id);
    
    if (!project) return false;

    const isApproved = [
      project.status === "approved",
      Boolean(project.reviewedAt),
      Boolean(project.reviewerId),
    ].every(Boolean);

    if (!isApproved) return false;

    const plan = plans.find((p) => +payload.amount === p.amount);
    if (!plan) return false;

    await registerProjectPayment({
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
