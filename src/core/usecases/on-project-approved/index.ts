import type { ProjectApplication } from "@/src/core/domain/events/project-aplication";
import type { LoyaltyProgramPlan } from "@/src/core/domain/events/loyalty-program";
import type * as repositories from "@/src/ports/out";
import { PaymentMetadata } from "../../domain/events/project-info";

type RegisterProjectPaymentDeps = {
  projectInfoRepository: repositories.GiverapProjectInfoRepository;
};

type RegisterProjectPaymentArgs = {
  project: ProjectApplication;
  plan: LoyaltyProgramPlan;
  payment: PaymentMetadata;
};

type PaymentMetadataWithPlan = PaymentMetadata & {
  plan: LoyaltyProgramPlan;
};

type ProjectInfoMetadata = {
  payments?: PaymentMetadataWithPlan[];
  [key: string]: unknown;
};

export type RegisterProjectPayment = (
  args: RegisterProjectPaymentArgs,
) => Promise<void>;

const serializePlan = (plan: LoyaltyProgramPlan): LoyaltyProgramPlan => ({
  ...plan,
});

export const buildRegisterProjectPayment =
  ({ projectInfoRepository }: RegisterProjectPaymentDeps): RegisterProjectPayment =>
  async ({ project, plan, payment }) => {
    const projectInfo = await projectInfoRepository.findById(project.id);
    if (!projectInfo) return;

    const metadata = (projectInfo.metadata ?? {}) as ProjectInfoMetadata;
    const existingPayments = Array.isArray(metadata.payments)
      ? metadata.payments
      : [];

    const alreadyRegistered = existingPayments.some(
      (registeredPayment) => registeredPayment.txDigest === payment.txDigest,
    );

    if (alreadyRegistered) return;

    const paymentWithPlan: PaymentMetadataWithPlan = {
      ...payment,
      plan: serializePlan(plan),
    };

    await projectInfoRepository.update(project.id, {
      metadata: {
        ...metadata,
        payments: [...existingPayments, paymentWithPlan],
      },
      status: project.status,
    });
  };
