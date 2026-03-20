import { Db, MongoClient } from "mongodb";
import { env } from "../config/env";

let client: MongoClient | null = null;
let db: Db | null = null;

export function isMongoConfigured() {
  return Boolean(env.MONGODB_URI && env.MONGODB_DB_NAME);
}

export async function getMongoDb() {
  if (!isMongoConfigured()) {
    return null;
  }

  if (!client) {
    client = new MongoClient(env.MONGODB_URI!);
    await client.connect();
    db = client.db(env.MONGODB_DB_NAME!);
  }

  return db;
}