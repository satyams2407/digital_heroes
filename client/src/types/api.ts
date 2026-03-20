export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

export type CharitySummary = {
  id: string;
  name: string;
  description: string;
  featured: boolean;
  minimumContributionPercentage: number;
};

export type ScoreEntry = {
  id: string;
  userId: string;
  scoreValue: number;
  playedAt: string;
};

export type SubscriptionRecord = {
  id: string;
  userId: string;
  planType: "monthly" | "yearly";
  status: "active" | "inactive" | "cancelled" | "lapsed" | "pending";
  startDate: string;
  renewalDate: string;
  stripeSubscriptionId: string | null;
};

export type ProfileRecord = {
  id: string;
  fullName: string;
  email: string;
  role: "public" | "subscriber" | "admin";
  charityId: string | null;
  charityContributionPercentage: number;
};

export type DashboardSnapshot = {
  profile: ProfileRecord | null;
  subscription: SubscriptionRecord | null;
  scores: ScoreEntry[];
};

export type DrawSummary = {
  id: string;
  monthKey: string;
  mode: "random" | "algorithmic";
  winningNumbers: number[];
  published: boolean;
  isRollover: boolean;
};

export type AdminOverview = {
  totalUsers: number;
  activeSubscriptions: number;
  totalDraws: number;
  charityCount: number;
};

export type SignupPayload = {
  email: string;
  password: string;
  charityId: string;
  charityContributionPercentage: number;
};