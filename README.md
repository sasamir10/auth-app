# Auth Lab

A learning project exploring production-style authentication in Next.js.

## Features

- Email/password sign-up and sign-in
- Email verification via Resend (verification required before sign-in)
- Google and GitHub OAuth
- Session-based auth with secure cookies
- MongoDB persistence through the Better Auth adapter

## Tech stack

Next.js, TypeScript, Tailwind CSS, Better Auth, MongoDB, Resend, Vercel

## Environment variables

See `.env.example` for the required variables. Never commit real secrets.

## Known gaps

- No password reset yet
- No account linking between email and social accounts
- No rate limiting on resend/sign-in
- Unverified sign-in does not yet show a "not verified" message or resend button
