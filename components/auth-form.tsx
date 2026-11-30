"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Fingerprint, LoaderCircle, LockKeyhole, Mail, UserRound } from "lucide-react";
import { Button } from "@heroui/react";
import { motion } from "motion/react";
import { toast } from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

type AuthFormProps = { mode: "signup" | "signin" };

export function AuthForm({ mode }: AuthFormProps) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setFormError("");
    const normalizedEmail = email.trim().toLowerCase();
    if (isSignup && !name.trim()) return setFormError("Enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return setFormError("Enter a valid email address.");
    if (password.length < 8 || password.length > 128) return setFormError("Use a password between 8 and 128 characters.");
    if (isSignup && password !== confirmPassword) return setFormError("Your passwords do not match.");

    setSubmitting(true);
    try {
      const result = isSignup
        ? await authClient.signUp.email({ name: name.trim(), email: normalizedEmail, password })
        : await authClient.signIn.email({ email: normalizedEmail, password });
      if (result.error) {
        const message = result.error.message || (isSignup ? "We couldn't create your account." : "Email or password is incorrect.");
        setFormError(message);
        toast.error(message);
        return;
      }
      toast.success(isSignup ? "Account created. Welcome to Auth Lab!" : "You’re signed in.");
      router.replace("/profile");
      router.refresh();
    } catch {
      const message = "Something went wrong. Check your connection and try again.";
      setFormError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return <div className="auth-layout">
    <div className="auth-brand"><Link className="brand" href="/"><span className="brand-mark"><Fingerprint size={21} /></span> auth<span className="brand-muted">lab</span></Link><span className="auth-brand-note">Authentication, made easier to understand.</span></div>
    <motion.section className="auth-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
      <div className="auth-card-heading"><span className="auth-symbol"><Fingerprint size={23} /></span><div className="eyebrow">{isSignup ? "START HERE" : "WELCOME BACK"}</div><h1>{isSignup ? "Create your account" : "Sign in to Auth Lab"}</h1><p>{isSignup ? "Your own space to explore secure authentication." : "Enter your details to continue to your profile."}</p></div>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {isSignup && <label className="field-label">Full name<span className="input-wrap"><UserRound size={17} /><input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Alex Morgan" required /></span></label>}
        <label className="field-label">Email address<span className="input-wrap"><Mail size={17} /><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></span></label>
        <label className="field-label">Password<span className="input-wrap"><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} autoComplete={isSignup ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={isSignup ? "At least 8 characters" : "Your password"} required /><button type="button" className="visibility-button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
        {isSignup && <label className="field-label">Confirm password<span className="input-wrap"><LockKeyhole size={17} /><input type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Enter your password again" required /><button type="button" className="visibility-button" aria-label={showConfirmPassword ? "Hide password" : "Show password"} onClick={() => setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>}
        {formError && <p className="form-error" role="alert">{formError}</p>}
        <Button type="submit" variant="primary" fullWidth isPending={submitting} isDisabled={submitting} className="submit-button">{submitting && <LoaderCircle className="spin" size={17} />}{isSignup ? "Create account" : "Sign in"}</Button>
      </form>
      <div className="auth-switch">{isSignup ? "Already have an account?" : "New to Auth Lab?"} <Link href={isSignup ? "/signin" : "/signup"}>{isSignup ? "Sign in" : "Create an account"}</Link></div>
      <div className="auth-security"><LockKeyhole size={14} /> Your password is securely hashed. It is never stored in plain text.</div>
    </motion.section>
    <footer className="auth-footer"><Link href="/">← Back to home</Link><span>Secure sessions. Simple ideas.</span></footer>
  </div>;
}
