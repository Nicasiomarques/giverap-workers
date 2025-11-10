import { ProjectApplicationModel } from "@/src/adapters/db/sequelize/giverap/project-application.model";
import { ProjectInfoModel } from "@/src/adapters/db/sequelize/giverap/project-info.model";
import { projectInfoRepository } from "@/src/adapters/db/sequelize/repositories/project-info.repository";
import { serverLogger } from "@/src/adapters/logging";
import { polling } from "@/src/shared/helpers";

const DEFAULT_INTERVAL_MS = Number(
	process.env.PROJECT_APPROVAL_JOB_INTERVAL ?? 60000,
);

const isProjectApproved = (project: ProjectApplicationModel): boolean => {
	return (
		project.status === "approved" &&
		Boolean(project.reviewedAt) &&
		Boolean(project.reviewerId)
	);
};

const buildProjectInfoPayload = (project: ProjectApplicationModel) => {
	const toStringOrUndefined = (value: unknown) =>
		typeof value === "string" ? value : undefined;

	return {
		id: project.id,
		name: toStringOrUndefined(project.projectName),
		handle: toStringOrUndefined(project.handle),
		description: toStringOrUndefined(project.description),
		website: toStringOrUndefined(project.website),
		projectType: toStringOrUndefined(project.projectType),
		targetAudience: toStringOrUndefined(project.targetAudience),
		isMindshareApproved: Boolean(project.requestMindshare ?? false),
		status: project.status ?? "approved",
		metadata: {
			payments: [],
		},
	};
};

export const startProjectApprovalJob = (
	intervalMs: number = DEFAULT_INTERVAL_MS,
) => {
	const projectInfoRepo = projectInfoRepository();

	serverLogger.info(
		`[ProjectApprovalJob] Starting with interval ${intervalMs}ms.`,
	);

	return polling("project-approval-job", async () => {
		const approvedProjects = await ProjectApplicationModel.findAll({
			where: { status: "approved" },
		});

		for (const project of approvedProjects) {
			if (!isProjectApproved(project)) continue;

			const existingProjectInfo = await ProjectInfoModel.findByPk(project.id);

			if (existingProjectInfo) continue;

			try {
				await projectInfoRepo.add(buildProjectInfoPayload(project));
				serverLogger.info(
					`[ProjectApprovalJob] Added project info for project ${project.id}.`,
				);
			} catch (error) {
				serverLogger.error(
					`[ProjectApprovalJob] Failed to add project info for project ${project.id}.`,
				);
				serverLogger.error(error);
			}
		}
	}, intervalMs);
};


