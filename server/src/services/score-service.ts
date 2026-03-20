import { randomUUID } from "crypto";
import { getMongoDb } from "../lib/mongodb";
import { addRollingScore, getLatestScores } from "./score-engine";
import { scores as mockScores } from "./mock-db";

export async function listScores() {
  const db = await getMongoDb();

  if (!db) {
    return mockScores;
  }

  return db.collection("scores").find({}, { projection: { _id: 0 } }).sort({ playedAt: -1 }).toArray();
}

export async function createScore(input: {
  userId: string;
  scoreValue: number;
  playedAt: string;
}) {
  const db = await getMongoDb();

  if (!db) {
    return addRollingScore(input);
  }

  const collection = db.collection("scores");
  await collection.insertOne({
    id: randomUUID(),
    userId: input.userId,
    scoreValue: input.scoreValue,
    playedAt: input.playedAt,
    createdAt: new Date().toISOString()
  });

  const latest = await collection.find({ userId: input.userId }, { projection: { _id: 0 } }).sort({ playedAt: -1 }).toArray();
  const staleIds = latest.slice(5).map((score) => score.id);

  if (staleIds.length > 0) {
    await collection.deleteMany({ id: { $in: staleIds } });
  }

  return latest.slice(0, 5);
}

export async function listLatestScores(userId: string) {
  const db = await getMongoDb();

  if (!db) {
    return getLatestScores(userId);
  }

  return db.collection("scores").find({ userId }, { projection: { _id: 0 } }).sort({ playedAt: -1 }).limit(5).toArray();
}