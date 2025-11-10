export type LoyaltyProgram = {
  id: number;
  projectId: number;
  name: string | null;
  description: string | null;
  isActive: boolean | null;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
  metadata: Record<string, unknown> | null;
  categoryId: number | null;
  maxParticipants: number | null;
  maxRewardsPerUser: number | null;
  requiredReputation: number | null;
  rewardAmount: number | null;
  rewardType: string | null;
};

export type LoyaltyProgramPlan = {
  id: number;
  name: string;
  amount: number;
  maxParticipants: number;
  durationInDays: number;
  maxRewardsPerUser: number;
  requiredReputation: number;
  rewardAmount: number;
  rewardType: string;
};

export type LoyaltyProgramMetadata = {
  projectId: number;
  projectName: string;
  projectDescription: string;
  projectWebsite: string;
  projectType: string;
  projectTargetAudience: string;
  projectGoals: string;
  plan: string;
};
