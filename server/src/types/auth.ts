export type RequestAuth = {
  userId: string;
  email: string;
  role: "subscriber" | "admin";
  source: "demo";
  accessToken?: string | null;
};