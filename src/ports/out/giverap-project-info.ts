import { ProjectInfo } from "@/src/core/domain/events/project-info";

export interface GiverapProjectInfoRepository {
  add(params: Omit<Partial<ProjectInfo>, | "createdAt" | "updatedAt">): Promise<void>;
  update(id: number, params: Partial<ProjectInfo>): Promise<void>;
  findById(id: number): Promise<ProjectInfo | null>;
}