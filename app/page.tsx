import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";

export default async function HomePage() {
    const session = await auth.api.getSession({ headers: await headers() });

    return (
        <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 py-12 sm:py-20">
            <header className="flex items-center justify-between gap-6 border-b border-slate-200 pb-5">
                <Link href="/" className="text-xl font-semibold text-slate-900">
                    Auth Lab
                </Link>
                <nav
                    aria-label="Main navigation"
                    className="flex gap-5 text-base font-medium"
                >
                    {session ? (
                        <Link
                            href="/profile"
                            className="text-blue-700 hover:underline"
                        >
                            Profile
                        </Link>
                    ) : (
                        <>
                            <Link
                                href="/signin"
                                className="text-blue-700 hover:underline"
                            >
                                Sign in
                            </Link>
                            <Link
                                href="/signup"
                                className="text-blue-700 hover:underline"
                            >
                                Sign up
                            </Link>
                        </>
                    )}
                </nav>
            </header>

            <section className="py-16 sm:py-24">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    Welcome to Auth Lab
                </h1>
                <p className="mt-4 max-w-xl text-lg leading-7 text-slate-600">
                    A small learning project for understanding registration,
                    login, and secure sessions.
                </p>
                {session && (
                    <p className="mt-6 text-base text-slate-700">
                        Signed in as {session.user.name}.
                    </p>
                )}
            </section>
        </main>
    );
}
