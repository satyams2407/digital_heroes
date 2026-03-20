import { charities as mockCharities } from "./mock-db";
import { getMongoDb } from "../lib/mongodb";

export async function listCharities() {
  const db = await getMongoDb();

  if (!db) {
    return mockCharities;
  }

  const collection = db.collection("charities");
  const data = await collection
    .find({}, { projection: { _id: 0, id: 1, name: 1, description: 1, featured: 1, minimumContributionPercentage: 1 } })
    .sort({ featured: -1, name: 1 })
    .toArray();

  return data.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.description,
    featured: Boolean(item.featured),
    minimumContributionPercentage: Number(item.minimumContributionPercentage ?? 10)
  }));
}