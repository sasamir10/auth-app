import { mongoClient, mongoDb } from "@/lib/mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";

export const auth = betterAuth({
    // Passing the client enables transactions on MongoDB Atlas replica sets.
    // The driver connects on demand when Better Auth handles its first request.
    database: mongodbAdapter(mongoDb, { client: mongoClient }),
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    trustedOrigins: process.env.BETTER_AUTH_URL
        ? [process.env.BETTER_AUTH_URL]
        : [],
    emailAndPassword: {
        enabled: true,
        minPasswordLength: 8,
        maxPasswordLength: 128,
    },
});
