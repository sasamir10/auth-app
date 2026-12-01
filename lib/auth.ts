import { sendVerificationEmail } from "@/lib/email";
import { mongoClient, mongoDb } from "@/lib/mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";

export const auth = betterAuth({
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
        requireEmailVerification: true, // ভেরিফাই ছাড়া সাইন ইন করা যাবে না
    },
    emailVerification: {
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        expiresIn: 3600, // ১ ঘণ্টা, সেকেন্ডে
        sendVerificationEmail: async ({ user, url }) => {
            // await না করলে সার্ভারলেস পরিবেশে ইমেইল যাওয়ার আগেই ফাংশন শেষ হয়ে যেতে পারে
            // এখানে void ব্যবহার করলে সাইন আপ রেসপন্স দ্রুত আসে, কিন্তু ফেইলিউর ধরা যায় না
            await sendVerificationEmail({
                to: user.email,
                name: user.name,
                url,
            });
        },
    },
});
