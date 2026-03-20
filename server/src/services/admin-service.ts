import { getMongoDb } from "../lib/mongodb";
import { charities, draws, profiles, subscriptions } from "./mock-db";

export async function getAdminOverview() {
  const db = await getMongoDb();

  if (!db) {
    return {
      totalUsers: profiles.length,
      activeSubscriptions: subscriptions.filter((item) => item.status === "active").length,
      totalDraws: draws.length,
      charityCount: charities.length
    };
  }

  const [totalUsers, activeSubscriptions, totalDraws, charityCount] = await Promise.all([
    db.collection("profiles").countDocuments(),
    db.collection("subscriptions").countDocuments({ status: "active" }),
    db.collection("draws").countDocuments(),
    db.collection("charities").countDocuments()
  ]);

  return {
    totalUsers,
    activeSubscriptions,
    totalDraws,
    charityCount
  };
}