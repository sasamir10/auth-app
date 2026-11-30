import { auth } from "@/lib/auth";
import {
    ArrowRight,
    Fingerprint,
    LockKeyhole,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";

export default async function Home() {
    const session = await auth.api.getSession({ headers: await headers() });

    return (
        <main className="home-page">
            <header className="site-header shell">
                <Link className="brand" href="/" aria-label="Auth Lab home">
                    <span className="brand-mark">
                        <Fingerprint size={20} />
                    </span>{" "}
                    auth <span className="brand-muted"> Lab</span>
                </Link>
                <nav className="header-nav" aria-label="Main navigation">
                    {session ? (
                        <Link className="nav-link" href="/profile">
                            Your profile <ArrowRight size={15} />
                        </Link>
                    ) : (
                        <>
                            <Link className="nav-link" href="/signin">
                                Sign in
                            </Link>
                            <Link className="nav-cta" href="/signup">
                                Create account <ArrowRight size={15} />
                            </Link>
                        </>
                    )}
                </nav>
            </header>

            <section className="hero shell">
                <div className="hero-copy">
                    <div className="eyebrow">
                        <span className="eyebrow-dot" /> A hands-on
                        authentication demo
                    </div>
                    <h1>
                        Identity, made
                        <br />
                        <span>understandable.</span>
                    </h1>
                    <p className="hero-description">
                        A small, real-world authentication app. Create an
                        account, keep a session, and see how it all fits
                        together.
                    </p>
                    <div className="hero-actions">
                        {session ? (
                            <Link className="hero-button" href="/profile">
                                Open your profile <ArrowRight size={17} />
                            </Link>
                        ) : (
                            <Link className="hero-button" href="/signup">
                                Get started <ArrowRight size={17} />
                            </Link>
                        )}
                        {!session && (
                            <Link className="secondary-link" href="/signin">
                                I already have an account{" "}
                                <ArrowRight size={15} />
                            </Link>
                        )}
                    </div>
                    <div className="hero-note">
                        <ShieldCheck size={16} /> Your credentials are handled
                        securely by Better Auth.
                    </div>
                </div>

                <div className="visual-wrap" aria-hidden="true">
                    <div className="visual-orbit orbit-one" />
                    <div className="visual-orbit orbit-two" />
                    <div className="visual-card">
                        <div className="visual-top">
                            <span className="window-dots">
                                <i />
                                <i />
                                <i />
                            </span>
                            <span className="secure-label">
                                <LockKeyhole size={12} /> SECURE SESSION
                            </span>
                        </div>
                        <div className="visual-avatar">
                            <Fingerprint size={29} />
                        </div>
                        <div className="visual-name">Your account</div>
                        <div className="visual-email">
                            protected by a server session
                        </div>
                        <div className="session-status">
                            <span className="status-pulse" /> SESSION ACTIVE{" "}
                            <span className="session-encrypted">
                                COOKIE · HTTP ONLY
                            </span>
                        </div>
                        <div className="visual-lines">
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                    <div className="floating-chip chip-top">
                        <Sparkles size={15} /> Passwords stay protected
                    </div>
                    <div className="floating-chip chip-bottom">
                        <span className="chip-check">✓</span> Private by default
                    </div>
                    <div className="visual-grid" />
                </div>
            </section>

            <section
                className="principles shell"
                aria-label="Application features"
            >
                <article>
                    <span className="principle-icon">
                        <LockKeyhole size={18} />
                    </span>
                    <div>
                        <h2>Secure by design</h2>
                        <p>
                            Passwords are hashed and sessions are managed by
                            Better Auth.
                        </p>
                    </div>
                </article>
                <article>
                    <span className="principle-icon">
                        <Fingerprint size={18} />
                    </span>
                    <div>
                        <h2>Real authentication</h2>
                        <p>
                            Sign-up and sign-in use a persistent MongoDB
                            database.
                        </p>
                    </div>
                </article>
                <article>
                    <span className="principle-icon">
                        <ShieldCheck size={18} />
                    </span>
                    <div>
                        <h2>Protected profile</h2>
                        <p>
                            Your profile is verified on the server before it is
                            shown.
                        </p>
                    </div>
                </article>
            </section>
            <footer className="site-footer shell">
                <span>Auth Lab</span>
                <span>Built to make authentication easier to learn.</span>
            </footer>
        </main>
    );
}
