import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/signout-button";
import { auth } from "@/lib/auth";

export default async function ProfilePage() {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
        redirect("/signin");
    }

    const user = session.user;

    return (
        <main className="mx-auto min-h-screen w-full max-w-2xl px-6 py-12 sm:py-16">
            <header className="flex items-center justify-between border-b border-slate-200 pb-5">
                <Link href="/" className="text-xl font-semibold text-slate-900">
                    Auth Lab
                </Link>
                <SignOutButton />
            </header>

            <section className="py-10">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                    Profile
                </h1>
                <p className="mt-2 text-base text-slate-600">
                    You are signed in. This page is protected by a server-side session check.
                </p>

                <dl className="mt-8 divide-y divide-slate-200 rounded-md border border-slate-200 px-5">
                    <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                        <dt className="text-base font-medium text-slate-700">Name</dt>
                        <dd className="mt-1 break-words text-base text-slate-900 sm:col-span-2 sm:mt-0">
                            {user.name}
                        </dd>
                    </div>
                    <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                        <dt className="text-base font-medium text-slate-700">Email</dt>
                        <dd className="mt-1 break-words text-base text-slate-900 sm:col-span-2 sm:mt-0">
                            {user.email}
                        </dd>
                    </div>
                    <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                        <dt className="text-base font-medium text-slate-700">User ID</dt>
                        <dd className="mt-1 break-all font-mono text-sm text-slate-900 sm:col-span-2 sm:mt-0">
                            {user.id}
                        </dd>
                    </div>
                    <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                        <dt className="text-base font-medium text-slate-700">Email verified</dt>
                        <dd className="mt-1 text-base text-slate-900 sm:col-span-2 sm:mt-0">
                            {user.emailVerified ? "Yes" : "No"}
                        </dd>
                    </div>
                </dl>
            </section>
        </main>
    );
}
