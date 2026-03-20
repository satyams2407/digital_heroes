import { getMongoDb } from "../lib/mongodb";
import { getSubscriberSnapshot } from "./mock-db";

export async function getDashboardSnapshot(userId: string) {
  const db = await getMongoDb();

  if (!db) {
    return getSubscriberSnapshot(userId);
  }

  const [profile, subscription, userScores] = await Promise.all([
    db.collection("profiles").findOne({ id: userId }, { projection: { _id: 0 } }),
    db.collection("subscriptions").findOne(
      { userId },
      {
        projection: { _id: 0 },
        sort: { createdAt: -1 }
      }
    ),
    db.collection("scores").find({ userId }, { projection: { _id: 0 } }).sort({ playedAt: -1 }).limit(5).toArray()
  ]);

  return {
    profile: profile ?? null,
    subscription: subscription ?? null,
    scores: userScores ?? []
  };
}