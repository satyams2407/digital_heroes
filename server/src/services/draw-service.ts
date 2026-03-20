import { getMongoDb } from "../lib/mongodb";
import { draws as mockDraws } from "./mock-db";
import { publishDraw, simulateDraw } from "./draw-engine";
import { DrawMode } from "../types/domain";

export async function listDraws() {
  const db = await getMongoDb();

  if (!db) {
    return mockDraws;
  }

  return db.collection("draws").find({}, { projection: { _id: 0 } }).sort({ monthKey: -1 }).toArray();
}

export async function simulate(mode: DrawMode) {
  return simulateDraw(mode);
}

export async function publish(mode: DrawMode) {
  const db = await getMongoDb();
  const result = publishDraw(mode);

  if (!db) {
    return result;
  }

  await db.collection("draws").updateOne(
    { id: result.draw.id },
    {
      $set: {
        ...result.draw,
        simulationData: result.simulation,
        updatedAt: new Date().toISOString()
      }
    },
    { upsert: true }
  );

  return result;
}