import { ProjectApplication } from "@/src/core/domain/events/project-aplication";

export type ProjectApprovalRecord = Pick<ProjectApplication, "id" | "status" | "reviewedAt" | "reviewerId">;

export interface GiverapProjectRepository {
  findById(id: number): Promise<ProjectApprovalRecord | null>;
}
