import { ProjectApplication } from "@/src/core/domain/events/project-aplication";

export interface GiverapProjectRepository {
  findById(id: number): Promise<ProjectApplication | null>;
}
