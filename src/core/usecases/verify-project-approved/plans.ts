// TODO: implemente real plan from database
const plans = [
    { id: 1, name: "regular", amount: 400000000, maxParticipants: 100, maxRewardsPerUser: 10, requiredReputation: 100, rewardAmount: 10, rewardType: "points", durationInDays: 30 },
    { id: 2, name: "premium", amount: 700000000, maxParticipants: 200, maxRewardsPerUser: 20, requiredReputation: 200, rewardAmount: 20, rewardType: "points", durationInDays: 60 },
    { id: 3, name: "enterprise", amount: 900000000, maxParticipants: 300, maxRewardsPerUser: 30, requiredReputation: 300, rewardAmount: 30, rewardType: "points", durationInDays: 90 },
  ];

export default plans;