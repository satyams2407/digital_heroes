import { subscriptions as mockSubscriptions } from "./mock-db";
import { getMongoDb } from "../lib/mongodb";

export async function listSubscriptions() {
  const db = await getMongoDb();

  if (!db) {
    return mockSubscriptions;
  }

  return db.collection("subscriptions").find({}, { projection: { _id: 0 } }).sort({ renewalDate: 1 }).toArray();
}