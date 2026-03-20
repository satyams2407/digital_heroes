import { Charity, Draw, Profile, Score, Subscription } from "../types/domain";

export const charities: Charity[] = [
  {
    id: "charity-1",
    name: "Fairways for Families",
    description: "Emergency family relief and counselling support.",
    featured: true,
    minimumContributionPercentage: 10
  },
  {
    id: "charity-2",
    name: "Greenside Youth Futures",
    description: "Youth mentorship and educational opportunities.",
    featured: false,
    minimumContributionPercentage: 10
  }
];

export const profiles: Profile[] = [
  {
    id: "user-1",
    fullName: "Alex Walker",
    email: "alex@example.com",
    role: "subscriber",
    charityId: "charity-1",
    charityContributionPercentage: 15
  },
  {
    id: "admin-1",
    fullName: "Operations Admin",
    email: "admin@example.com",
    role: "admin",
    charityId: null,
    charityContributionPercentage: 0
  }
];

export const subscriptions: Subscription[] = [
  {
    id: "sub-1",
    userId: "user-1",
    planType: "yearly",
    status: "active",
    startDate: "2026-01-14",
    renewalDate: "2026-04-14",
    stripeSubscriptionId: "sub_mock_123"
  }
];

export const scores: Score[] = [
  { id: "score-1", userId: "user-1", scoreValue: 37, playedAt: "2026-03-18" },
  { id: "score-2", userId: "user-1", scoreValue: 33, playedAt: "2026-03-12" },
  { id: "score-3", userId: "user-1", scoreValue: 41, playedAt: "2026-03-09" },
  { id: "score-4", userId: "user-1", scoreValue: 36, playedAt: "2026-03-03" },
  { id: "score-5", userId: "user-1", scoreValue: 34, playedAt: "2026-02-26" }
];

export const draws: Draw[] = [
  {
    id: "draw-1",
    monthKey: "2026-02",
    mode: "algorithmic",
    winningNumbers: [33, 34, 36, 37, 41],
    published: true,
    isRollover: true
  }
];

export function getSubscriberSnapshot(userId: string) {
  return {
    profile: profiles.find((profile) => profile.id === userId) ?? null,
    subscription:
      subscriptions.find((subscription) => subscription.userId === userId) ?? null,
    scores: scores
      .filter((score) => score.userId === userId)
      .sort((left, right) => right.playedAt.localeCompare(left.playedAt))
  };
}