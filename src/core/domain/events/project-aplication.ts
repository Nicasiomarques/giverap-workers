export interface ProjectApplication {
  id: number;
  userId: number;
  projectName: string;
  handle: string
  description: string
  website: string
  projectType: string
  targetAudience: string
  goals: string
  twitterFollowers: number
  communitySize: number
  achievements: string
  requestMindshare: boolean
  mindshareJustification: string
  plannedLoyaltyPrograms: string
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: string
  reviewedAt: string
  rejectionReason: string
  rejectionDetails: string
  version: number
  reviewerId: number
}