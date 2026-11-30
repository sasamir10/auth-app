"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useState } from "react";

type AuthFormProps = {
    mode: "signin" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
    const isSignUp = mode === "signup";
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (isSubmitting || successMessage) return;
        setErrorMessage("");
        setSuccessMessage("");

        if (isSignUp && !name.trim()) {
            setErrorMessage("Enter your name.");
            return;
        }

        if (password.length < 8 || password.length > 128) {
            setErrorMessage("Password must be between 8 and 128 characters.");
            return;
        }

        if (isSignUp && password !== confirmPassword) {
            setErrorMessage("Passwords do not match.");
            return;
        }

        setIsSubmitting(true);

        try {
            const result = isSignUp
                ? await authClient.signUp.email({
                      name: name.trim(),
                      email: email.trim().toLowerCase(),
                      password,
                  })
                : await authClient.signIn.email({
                      email: email.trim().toLowerCase(),
                      password,
                  });

            if (result.error) {
                setErrorMessage(
                    result.error.message ||
                        "Unable to authenticate. Please try again.",
                );
                return;
            }

            setSuccessMessage(
                isSignUp
                    ? "Account created. Opening your profile…"
                    : "Signed in. Opening your profile…",
            );
            window.setTimeout(() => {
                router.replace("/profile");
                router.refresh();
            }, 500);
        } catch {
            setErrorMessage(
                "Something went wrong. Check your connection and try again.",
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section className="mx-auto w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h1 className="text-2xl font-semibold text-slate-900">
                {isSignUp ? "Create an account" : "Sign in"}
            </h1>
            <p className="mt-2 text-base text-slate-600">
                {isSignUp
                    ? "Enter your details to get started."
                    : "Enter your email and password."}
            </p>

            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
                {isSignUp && (
                    <div>
                        <label
                            htmlFor="name"
                            className="mb-2 block text-base font-medium text-slate-800"
                        >
                            Full name
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-3 text-base text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                )}

                <div>
                    <label
                        htmlFor="email"
                        className="mb-2 block text-base font-medium text-slate-800"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3 py-3 text-base text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                </div>

                <div>
                    <label
                        htmlFor="password"
                        className="mb-2 block text-base font-medium text-slate-800"
                    >
                        Password
                    </label>
                    <div className="flex rounded-md border border-slate-300 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete={
                                isSignUp ? "new-password" : "current-password"
                            }
                            minLength={8}
                            maxLength={128}
                            required
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            className="min-w-0 flex-1 rounded-md px-3 py-3 text-base text-slate-900 outline-none"
                        />
                        <button
                            type="button"
                            aria-label={
                                showPassword ? "Hide password" : "Show password"
                            }
                            aria-pressed={showPassword}
                            onClick={() => setShowPassword(!showPassword)}
                            className="rounded-r-md px-3 text-sm font-medium text-blue-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                    {isSignUp && (
                        <p className="mt-1 text-sm text-slate-600">
                            Use 8 to 128 characters.
                        </p>
                    )}
                </div>

                {isSignUp && (
                    <div>
                        <label
                            htmlFor="confirm-password"
                            className="mb-2 block text-base font-medium text-slate-800"
                        >
                            Confirm password
                        </label>
                        <input
                            id="confirm-password"
                            name="confirm-password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            minLength={8}
                            maxLength={128}
                            required
                            value={confirmPassword}
                            onChange={(event) =>
                                setConfirmPassword(event.target.value)
                            }
                            className="w-full rounded-md border border-slate-300 px-3 py-3 text-base text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                )}

                {errorMessage && (
                    <p role="alert" className="text-base text-red-700">
                        {errorMessage}
                    </p>
                )}
                {successMessage && (
                    <p role="status" className="text-base text-green-700">
                        {successMessage}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting || Boolean(successMessage)}
                    className="w-full rounded-md bg-blue-700 px-4 py-3 text-base font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting
                        ? "Please wait…"
                        : isSignUp
                          ? "Create account"
                          : "Sign in"}
                </button>
            </form>

            <p className="mt-6 text-base text-slate-700">
                {isSignUp ? "Already have an account?" : "New to Auth Lab?"}{" "}
                <Link
                    href={isSignUp ? "/signin" : "/signup"}
                    className="font-medium text-blue-700 underline underline-offset-2"
                >
                    {isSignUp ? "Sign in" : "Sign up"}
                </Link>
            </p>
        </section>
    );
}
