// src/lib/mongodb.ts
import { MongoClient } from "mongodb";

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is not set in environment");
}

const uri = process.env.MONGODB_URI;
let cached: { client: MongoClient | null } = (global as any)._mongo || { client: null };

export async function connectToDatabase() {
  if (cached.client) return cached.client;
  const client = new MongoClient(uri);
  await client.connect();
  cached.client = client;
  (global as any)._mongo = cached;
  return client;
}
