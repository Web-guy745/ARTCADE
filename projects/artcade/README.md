# ARTCADE — Phase 1: Authentication

This is the first build phase of ARTCADE: email/password sign up and login,
powered by Supabase. Everything else (portfolios, uploads, discovery, Monad)
comes in later phases, on top of this foundation.

## What's built

- Sign up with email + password, choosing "Artist" or "Client"
- Log in / log out
- **Forgot password** (`/forgot-password`) and **reset password** (`/reset-password`) flow
- A `profiles` table row is created automatically on sign up
- `/dashboard` is a protected route — logged-out visitors get redirected to `/login`
- Brand colors, fonts, and the ARTCADE logo are wired in

### Forgot password flow

1. On `/login`, tap **Forgot password?** below the password field.
2. Enter your email on `/forgot-password` — you'll always see the same
   "check your inbox" message, whether or not that email has an account
   (this is intentional, so the page can't be used to check who's registered).
3. Supabase emails a link to `/reset-password`.
4. Opening that link starts a temporary "recovery session." The page waits
   for Supabase to confirm this before showing the form — if the link is
   expired or invalid, you'll see a message with a button to request a new one.
5. Enter and confirm a new password (6+ characters, with show/hide toggles),
   then you're redirected to `/login`.

**Important — Supabase URL configuration:** for the reset link to work, add
your app's URL to Supabase under **Authentication → URL Configuration**:
- **Site URL**: your production URL, e.g. `https://your-app.vercel.app`
- **Redirect URLs**: add both `http://localhost:5173/reset-password` (for
  local testing) and `https://your-app.vercel.app/reset-password` (for
  production)

Without this, Supabase will reject the redirect and the reset link won't work.

## 1. Create your Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project (or use an existing one).
2. In your project, open **SQL Editor** and paste in the contents of `supabase/schema.sql`, then run it. This creates the `profiles` table.
3. Go to **Settings → API** and copy your **Project URL** and **anon public key**.
4. (Optional, for testing) Go to **Authentication → Providers → Email** and turn off "Confirm email" if you want to skip email verification while testing.

## 2. Add your credentials

Copy `.env.example` to a new file named `.env`, and paste in your values:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

## 3. Upload to GitHub

Since you're working from your phone: create a new repo on GitHub, then use
the "Upload files" button on the repo page to drag in this whole folder
(minus `node_modules`, which doesn't exist yet anyway).

## 4. Run it

If you're testing on a computer:

```
npm install
npm run dev
```

If you're deploying straight from GitHub (e.g. to Vercel), just import the
repo — Vercel will run `npm install` and `npm run build` for you. Remember to
add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Environment Variables
in the Vercel project settings, since `.env` itself isn't uploaded to GitHub.

## Folder structure so far

```
src/
 ├── assets/       → logo
 ├── components/   → Navbar, ProtectedRoute
 ├── context/      → AuthContext (session, sign up, sign in, sign out)
 ├── lib/          → supabaseClient
 ├── pages/        → Landing, Login, Signup, Dashboard
 └── styles/       → Tailwind + design tokens
supabase/
 └── schema.sql    → run this once in your Supabase SQL Editor
```

## Next phase

Once you've confirmed sign up → login → dashboard works end to end, the next
step is **Artist Profiles**: editable bio, avatar, country, specialties, and
the public artist profile page.
