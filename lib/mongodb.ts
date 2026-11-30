import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri)
    throw new Error(
        "MONGODB_URI is not set. Copy .env.example to .env.local and configure MongoDB.",
    );

const globalForMongo = globalThis as typeof globalThis & {
    mongoClient?: MongoClient;
};
export const mongoClient = globalForMongo.mongoClient ?? new MongoClient(uri);
export const mongoDb = mongoClient.db();
if (process.env.NODE_ENV !== "production")
    globalForMongo.mongoClient = mongoClient;
