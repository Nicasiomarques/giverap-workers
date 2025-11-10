import { Op } from "sequelize";

import { LoyaltyProgramModel } from "@/src/adapters/db/sequelize/giverap/loyalty-program.model";
import { ProjectInfoModel } from "@/src/adapters/db/sequelize/giverap/project-info.model";
import { loyaltyProgramRepository } from "@/src/adapters/db/sequelize/repositories/loyalty-program.repository";
import { serverLogger } from "@/src/adapters/logging";
import { LoyaltyProgramPlan } from "@/src/core/domain/events/loyalty-program";
import { PaymentMetadata } from "@/src/core/domain/events/project-info";
import { getRelativeEndDate } from "@/src/core/usecases/on-project-approved/helpers";
import { polling } from "@/src/shared/helpers";

type PaymentMetadataWithPlan = PaymentMetadata & { plan: LoyaltyProgramPlan };

type ProjectInfoMetadata = {
	payments?: PaymentMetadataWithPlan[];
};

const DEFAULT_INTERVAL_MS = Number(
	process.env.PROJECT_PAYMENT_JOB_INTERVAL ?? 60000,
);

const extractMetadata = (
	projectInfo: ProjectInfoModel,
): ProjectInfoMetadata => {
	const rawMetadata = projectInfo.getDataValue("metadata");

	if (!rawMetadata || typeof rawMetadata !== "object") return {};

	return rawMetadata as ProjectInfoMetadata;
};

export const startProjectPaymentJob = (
	intervalMs: number = DEFAULT_INTERVAL_MS,
) => {
	const loyaltyRepo = loyaltyProgramRepository();

	serverLogger.info(
		`[ProjectPaymentJob] Starting with interval ${intervalMs}ms.`,
	);

	return polling("project-payment-job", async () => {
		const projectInfos = await ProjectInfoModel.findAll({
			where: { metadata: { [Op.ne]: null } },
		});

		for (const projectInfo of projectInfos) {
			const existingProgram = await LoyaltyProgramModel.findOne({
				where: { projectId: projectInfo.id },
			});

			if (existingProgram) continue;

			const metadata = extractMetadata(projectInfo);
			const payment = metadata.payments?.find(
				(p) => p?.plan && typeof p.plan === "object",
			);

			if (!payment) continue;

			const { plan } = payment;

			try {
				const { startDate, endDate } = getRelativeEndDate(
					plan.durationInDays,
				);

				await loyaltyRepo.add({
					projectId: projectInfo.id,
					name: `Loyalty Program ${projectInfo.name}`,
					description: projectInfo.description ?? 'No description',
					isActive: true,
					startDate,
					endDate,
					metadata: {
						projectId: projectInfo.id,
						projectName: projectInfo.name,
						projectDescription: projectInfo.description ?? 'No description',
						projectWebsite: projectInfo.website,
						projectType: projectInfo.projectType,
						projectTargetAudience: projectInfo.targetAudience,
						plan: plan.name,
						planId: plan.id,
					},
					maxParticipants: plan.maxParticipants,
					maxRewardsPerUser: plan.maxRewardsPerUser,
					requiredReputation: plan.requiredReputation,
					rewardAmount: plan.rewardAmount,
					rewardType: plan.rewardType,
				});

				serverLogger.info(
					`[ProjectPaymentJob] Created loyalty program for project ${projectInfo.id}.`,
				);
			} catch (error) {
				serverLogger.error(
					`[ProjectPaymentJob] Failed to create loyalty program for project ${projectInfo.id}.`,
				);
				serverLogger.error(error);
			}
		}
	}, intervalMs);
};


