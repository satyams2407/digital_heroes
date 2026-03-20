export type Charity = {
  id: string;
  name: string;
  location: string;
  focus: string;
  featured: boolean;
  description: string;
  events: string[];
};

export type Plan = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  description: string;
  emphasis?: string;
};

export type ScoreEntry = {
  date: string;
  value: number;
};

export type DrawResult = {
  month: string;
  winningNumbers: number[];
  jackpot: string;
  winners3: number;
  winners4: number;
  winners5: number;
};

export const plans: Plan[] = [
  {
    id: "monthly",
    name: "Monthly Impact",
    price: "PS29",
    cadence: "per month",
    description:
      "Flexible access to score entry, charity contributions, and monthly prize pool participation."
  },
  {
    id: "yearly",
    name: "Yearly Impact",
    price: "PS299",
    cadence: "per year",
    description:
      "Best-value plan with uninterrupted access, reporting continuity, and discounted annual pricing.",
    emphasis: "Most popular"
  }
];

export const charities: Charity[] = [
  {
    id: "charity-1",
    name: "Fairways for Families",
    location: "Manchester",
    focus: "Family hardship grants",
    featured: true,
    description:
      "Provides fast relief grants, counselling support, and emergency essentials for families under financial strain.",
    events: ["Spring Golf Day", "Junior Bursary Showcase"]
  },
  {
    id: "charity-2",
    name: "Greenside Youth Futures",
    location: "Birmingham",
    focus: "Youth mentorship",
    featured: false,
    description:
      "Funds after-school mentoring, confidence workshops, and sport access for underrepresented young people.",
    events: ["Summer Skills Week", "Mentor Match Dinner"]
  },
  {
    id: "charity-3",
    name: "The Recovery Caddie",
    location: "Leeds",
    focus: "Mental health recovery",
    featured: true,
    description:
      "Pairs structured wellbeing support with golf-led community recovery sessions for adults rebuilding confidence.",
    events: ["Recovery Open", "Community Clinic Weekend"]
  }
];

export const recentScores: ScoreEntry[] = [
  { date: "2026-03-18", value: 37 },
  { date: "2026-03-12", value: 33 },
  { date: "2026-03-09", value: 41 },
  { date: "2026-03-03", value: 36 },
  { date: "2026-02-26", value: 34 }
];

export const drawResults: DrawResult[] = [
  {
    month: "February 2026",
    winningNumbers: [33, 34, 36, 37, 41],
    jackpot: "PS8,450",
    winners3: 18,
    winners4: 4,
    winners5: 0
  },
  {
    month: "January 2026",
    winningNumbers: [29, 31, 32, 35, 40],
    jackpot: "PS6,900",
    winners3: 24,
    winners4: 3,
    winners5: 1
  }
];