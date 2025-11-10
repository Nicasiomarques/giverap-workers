import type { ProjectApplication } from "@/src/core/domain/events/project-aplication";
import type * as repositories from "@/src/ports/out";
import type { LoyaltyProgramPlan } from "@/src/core/domain/events/loyalty-program";
import { PaymentMetadata } from "../../domain/events/project-info";
import { getRelativeEndDate } from "./helpers";

type OnProjectApprovedDeps = {
  projectInfoRepository: repositories.GiverapProjectInfoRepository;
  loyaltyProgramRepository: repositories.GiverapLoyaltyProgramRepository;
};

type OnProjectApprovedArgs = {
  project: ProjectApplication;
  plan: LoyaltyProgramPlan;
  payment: PaymentMetadata;
};

export type OnProjectApproved = (args: OnProjectApprovedArgs) => Promise<void>;

export const buildOnProjectApproved =
  ({ projectInfoRepository, loyaltyProgramRepository }: OnProjectApprovedDeps): OnProjectApproved =>
  async ({ project, plan, payment }) => {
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
        payments: [
          {
            plan,
            txDigest: payment.txDigest,
            receiver: payment.receiver,
            paidBy: payment.paidBy,
            amount: payment.amount,
            paidAt: payment.paidAt,
          },
        ],
      },
    });

    await loyaltyProgramRepository.add({
      projectId: project.id,
      name: `Loyalty Program ${project.projectName}`,
      description: project.description,
      isActive: true,
      ...getRelativeEndDate(plan.durationInDays),
      metadata: {
        projectId: project.id,
        projectName: project.projectName,
        projectDescription: project.description,
        projectWebsite: project.website,
        projectType: project.projectType,
        projectTargetAudience: project.targetAudience,
        projectGoals: project.goals,
        plan: plan.name,
        planId: plan.id,
      },
      maxParticipants: plan.maxParticipants,
      maxRewardsPerUser: plan.maxRewardsPerUser,
      requiredReputation: plan.requiredReputation,
      rewardAmount: plan.rewardAmount,
      rewardType: plan.rewardType,
    });
  };

