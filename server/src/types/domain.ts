export type SubscriptionStatus =
  | "active"
  | "inactive"
  | "cancelled"
  | "lapsed"
  | "pending";

export type DrawMode = "random" | "algorithmic";

export type MatchTier = 3 | 4 | 5;

export type Role = "public" | "subscriber" | "admin";

export interface Charity {
  id: string;
  name: string;
  description: string;
  featured: boolean;
  minimumContributionPercentage: number;
}

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  role: Role;
  charityId: string | null;
  charityContributionPercentage: number;
}

export interface Subscription {
  id: string;
  userId: string;
  planType: "monthly" | "yearly";
  status: SubscriptionStatus;
  startDate: string;
  renewalDate: string;
  stripeSubscriptionId: string | null;
}

export interface Score {
  id: string;
  userId: string;
  scoreValue: number;
  playedAt: string;
}

export interface Draw {
  id: string;
  monthKey: string;
  mode: DrawMode;
  winningNumbers: number[];
  published: boolean;
  isRollover: boolean;
}