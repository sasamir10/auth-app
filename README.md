# Auth Lab

A small authentication learning app built with Next.js App Router, Better Auth, MongoDB, HeroUI, and Motion.

## Requirements

- Node.js 20.9 or newer
- npm
- A MongoDB Atlas database (or a local MongoDB server)

## Configure MongoDB Atlas

1. Create an Atlas project and database deployment.
2. Create a database user with a strong password. This is separate from your Atlas account.
3. In **Network Access**, allow the IP address where the app will run. For local development, add your current public IP.
4. In **Connect → Drivers**, copy the Node.js connection string. Replace the username and password placeholders, and add `auth_lab` as the database name in the path before the query string. URI-encode special characters in the database password.
5. Copy `.env.example` to `.env.local`, then set `MONGODB_URI` to that connection string.
6. Generate a secret with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` and set `BETTER_AUTH_SECRET` in `.env.local`.
7. Set `BETTER_AUTH_URL` and `NEXT_PUBLIC_BETTER_AUTH_URL` to `http://localhost:3000` for local development. For deployment, set both to the deployed origin, with no trailing slash.

Never commit `.env.local` or share the MongoDB connection string. The example file is safe to commit and contains placeholders only.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The first successful sign-up creates Better Auth user, account, and session documents in the configured MongoDB database. The MongoDB adapter creates the needed collections and indexes as the application runs; no hand-written schema or migration is required.

## Authentication flow

1. The sign-up and sign-in forms call Better Auth's browser client methods. Better Auth validates the credentials and handles password hashing and verification.
2. Better Auth's Next.js route handler at `/api/auth/[...all]` receives those requests. Its MongoDB adapter persists user, credential account, and session data.
3. On success, Better Auth sets its session cookie. The app does not store credentials or session tokens in local storage.
4. The homepage checks the current session on the server to choose the right navigation.
5. `/profile` calls `auth.api.getSession()` with the incoming request headers in a Server Component. Missing or invalid sessions are redirected to `/signin` before profile data is rendered.
6. Sign out calls Better Auth, which invalidates the session, clears the cookie, and returns the visitor to the homepage.

Email verification is not enabled: this learning app does not configure an email sender. New users can sign in immediately, and the profile displays the account's actual verification status.

## Project structure

```text
src/
  app/
    api/auth/[...all]/route.ts  Better Auth request handler
    profile/page.tsx            Server-verified protected profile
    signin/page.tsx             Sign-in route
    signup/page.tsx             Sign-up route
    layout.tsx                  Shared metadata and toast host
    page.tsx                    Session-aware public homepage
  components/
    auth-form.tsx               Sign-up/sign-in form and client calls
    signout-button.tsx          Session invalidation control
  lib/
    auth.ts                     Better Auth and MongoDB adapter config
    auth-client.ts              Browser authentication client
    mongodb.ts                  Reused MongoDB client connection
```

## Checks

Run `npm run lint` and `npm run build` to check the project. End-to-end registration and database persistence require a reachable MongoDB instance and valid values in `.env.local`.
