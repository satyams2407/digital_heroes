import { profiles } from "./mock-db";
import { RequestAuth } from "../types/auth";
import { getMongoDb } from "../lib/mongodb";

function getDemoProfile(userId?: string, demoRole?: string) {
  if (userId) {
    return profiles.find((profile) => profile.id === userId) ?? null;
  }

  if (demoRole === "admin") {
    return profiles.find((profile) => profile.role === "admin") ?? null;
  }

  return profiles.find((profile) => profile.role === "subscriber") ?? null;
}

export async function resolveRequestAuth(input: {
  accessToken?: string | null;
  demoUserId?: string | null;
  demoRole?: string | null;
}): Promise<RequestAuth | null> {
  const profile = getDemoProfile(input.demoUserId ?? undefined, input.demoRole ?? undefined);

  if (!profile) {
    return null;
  }

  return {
    userId: profile.id,
    email: profile.email,
    role: profile.role === "admin" ? "admin" : "subscriber",
    source: "demo",
    accessToken: null
  };
}

export async function getCurrentProfile(userId: string) {
  const db = await getMongoDb();

  if (!db) {
    return profiles.find((item) => item.id === userId) ?? null;
  }

  return db.collection("profiles").findOne({ id: userId }, { projection: { _id: 0 } });
}

export async function syncCurrentProfile(input: {
  auth: RequestAuth;
  fullName: string;
  charityId: string | null;
  charityContributionPercentage: number;
}) {
  const db = await getMongoDb();

  if (!db) {
    const existing = profiles.find((profile) => profile.id === input.auth.userId);
    if (existing) {
      existing.fullName = input.fullName;
      existing.email = input.auth.email;
      existing.charityId = input.charityId;
      existing.charityContributionPercentage = input.charityContributionPercentage;
      return existing;
    }

    const created = {
      id: input.auth.userId,
      fullName: input.fullName,
      email: input.auth.email,
      role: input.auth.role,
      charityId: input.charityId,
      charityContributionPercentage: input.charityContributionPercentage
    };
    profiles.push(created);
    return created;
  }

  await db.collection("profiles").updateOne(
    { id: input.auth.userId },
    {
      $set: {
        id: input.auth.userId,
        fullName: input.fullName,
        email: input.auth.email,
        role: input.auth.role,
        charityId: input.charityId,
        charityContributionPercentage: input.charityContributionPercentage,
        updatedAt: new Date().toISOString()
      }
    },
    { upsert: true }
  );

  return getCurrentProfile(input.auth.userId);
}