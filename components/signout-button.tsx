"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignOutButton() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    async function handleSignOut() {
        if (isSubmitting) return;

        setIsSubmitting(true);
        setErrorMessage("");

        try {
            const { error } = await authClient.signOut();

            if (error) {
                setErrorMessage("Unable to sign out. Please try again.");
                return;
            }

            router.replace("/");
            router.refresh();
        } catch {
            setErrorMessage(
                "Something went wrong. Check your connection and try again.",
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div>
            <button
                type="button"
                onClick={handleSignOut}
                disabled={isSubmitting}
                className="rounded-md border border-slate-300 px-4 py-2 text-base font-medium text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSubmitting ? "Signing out…" : "Log out"}
            </button>
            {errorMessage && (
                <p role="alert" className="mt-2 text-sm text-red-700">
                    {errorMessage}
                </p>
            )}
        </div>
    );
}
