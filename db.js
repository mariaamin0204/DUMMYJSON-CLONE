import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || "dummyjson_clone";

if (!uri) {
  throw new Error("MONGODB_URI is missing in .env file");
}

const client = new MongoClient(uri);
let dbInstance = null;

export async function connectDB() {
  if (dbInstance) {
    return dbInstance;
  }
  await client.connect();
  dbInstance = client.db(dbName);
  console.log(`Connected to MongoDB: ${dbName}`);
  return dbInstance;
}