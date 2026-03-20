import { charities as seededCharities, drawResults, recentScores } from "../data/mockData";
import { AdminOverview, CharitySummary, DashboardSnapshot, DrawSummary } from "../types/api";

export const fallbackCharities: CharitySummary[] = seededCharities.map((charity) => ({
  id: charity.id,
  name: charity.name,
  description: charity.description,
  featured: charity.featured,
  minimumContributionPercentage: 10
}));

export const fallbackDraws: DrawSummary[] = drawResults.map((draw, index) => ({
  id: `draw-${index + 1}`,
  monthKey: draw.month,
  mode: "algorithmic",
  winningNumbers: draw.winningNumbers,
  published: true,
  isRollover: draw.winners5 === 0
}));

export const fallbackDashboard: DashboardSnapshot = {
  profile: {
    id: "user-1",
    fullName: "Alex Walker",
    email: "alex@example.com",
    role: "subscriber",
    charityId: "charity-1",
    charityContributionPercentage: 15
  },
  subscription: {
    id: "sub-1",
    userId: "user-1",
    planType: "yearly",
    status: "active",
    startDate: "2026-01-14",
    renewalDate: "2026-04-14",
    stripeSubscriptionId: "sub_mock_123"
  },
  scores: recentScores.map((score, index) => ({
    id: `score-${index + 1}`,
    userId: "user-1",
    scoreValue: score.value,
    playedAt: score.date
  }))
};

export const fallbackAdminOverview: AdminOverview = {
  totalUsers: 1482,
  activeSubscriptions: 1284,
  totalDraws: fallbackDraws.length,
  charityCount: fallbackCharities.length
};