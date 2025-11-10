import { LoyaltyProgram } from "@/src/core/domain/events/loyalty-program";

export interface GiverapLoyaltyProgramRepository {
  add(params: Omit<Partial<LoyaltyProgram>, "createdAt" | "updatedAt">): Promise<void>;
}




