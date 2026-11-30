import { SignOutButton } from "@/components/signout-button";
import { auth } from "@/lib/auth";
import {
    ArrowLeft,
    BadgeCheck,
    CalendarDays,
    Fingerprint,
    Mail,
    ShieldCheck,
    UserRound,
} from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) redirect("/signin");
    const user = session.user;

    return (
        <main className="profile-page">
            <header className="site-header shell">
                <Link className="brand" href="/">
                    <span className="brand-mark">
                        <Fingerprint size={21} />
                    </span>{" "}
                    auth<span className="brand-muted">lab</span>
                </Link>
                <SignOutButton />
            </header>
            <section className="profile-content shell">
                <Link href="/" className="back-link">
                    <ArrowLeft size={15} /> Home
                </Link>
                <div className="profile-heading">
                    <span className="eyebrow">
                        <span className="eyebrow-dot" /> PRIVATE PROFILE
                    </span>
                    <h1>Your account</h1>
                    <p>
                        This information comes from your verified server
                        session.
                    </p>
                </div>
                <div className="profile-card">
                    <div className="profile-card-top">
                        <div className="profile-avatar">
                            <UserRound size={28} />
                        </div>
                        <div>
                            <h2>{user.name}</h2>
                            <p>{user.email}</p>
                        </div>
                        <span className="verified-pill">
                            <ShieldCheck size={14} /> Authenticated
                        </span>
                    </div>
                    <div className="profile-details">
                        <div className="detail-row">
                            <span className="detail-icon">
                                <UserRound size={17} />
                            </span>
                            <div>
                                <span className="detail-label">Full name</span>
                                <span className="detail-value">
                                    {user.name}
                                </span>
                            </div>
                        </div>
                        <div className="detail-row">
                            <span className="detail-icon">
                                <Mail size={17} />
                            </span>
                            <div>
                                <span className="detail-label">
                                    Email address
                                </span>
                                <span className="detail-value">
                                    {user.email}
                                </span>
                            </div>
                            <span
                                className={
                                    user.emailVerified
                                        ? "email-state verified"
                                        : "email-state"
                                }
                            >
                                <BadgeCheck size={14} />{" "}
                                {user.emailVerified
                                    ? "Verified"
                                    : "Not verified"}
                            </span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-icon">
                                <Fingerprint size={17} />
                            </span>
                            <div>
                                <span className="detail-label">User ID</span>
                                <span className="detail-value id-value">
                                    {user.id}
                                </span>
                            </div>
                        </div>
                        <div className="detail-row">
                            <span className="detail-icon">
                                <CalendarDays size={17} />
                            </span>
                            <div>
                                <span className="detail-label">
                                    Account created
                                </span>
                                <span className="detail-value">
                                    {new Date(user.createdAt).toLocaleString(
                                        "en",
                                        {
                                            dateStyle: "long",
                                            timeStyle: "short",
                                        },
                                    )}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="session-note">
                        <ShieldCheck size={16} aria-hidden="true" /> Session
                        validated on the server for this request.
                    </div>
                </div>
                <div className="learning-note">
                    <span className="learning-spark">✳</span>
                    <p>
                        <strong>What’s happening?</strong> Better Auth reads the
                        secure session cookie, validates it against MongoDB, and
                        shares your user record with this server-rendered page.
                    </p>
                </div>
            </section>
        </main>
    );
}
