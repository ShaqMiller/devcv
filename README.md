# DevCV — Resume builder for developers

Built with Next.js 14, Supabase, Stripe, and the Anthropic Claude API.

## Quick start

```bash
npm install
cp .env.local.example .env.local
# Fill in all values in .env.local (see steps below)
npm run dev
```

## Setup checklist

### 1. Supabase
1. Create a project at https://supabase.com
2. Copy your URL and anon key into `.env.local`
3. Run `supabase/migration.sql` in the Supabase SQL editor
4. Enable Email auth in Authentication → Providers

### 2. GitHub OAuth App
1. Go to https://github.com/settings/developers → New OAuth App
2. Set callback URL to `http://localhost:3000/api/github/callback`
3. Copy Client ID and Client Secret into `.env.local`

### 3. Anthropic API
1. Get your key at https://console.anthropic.com
2. Add to `ANTHROPIC_API_KEY` in `.env.local`

### 4. Stripe
1. Create an account at https://stripe.com
2. In test mode, create two products:
   - **DevCV Pro (one-time)** — $19 one-time payment
   - **DevCV Pro (annual)** — $49/year subscription
3. Copy the price IDs into `.env.local`
4. For webhooks locally: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
5. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`

## Project structure

```
app/
  api/
    auth/callback/     Supabase auth callback
    bullets/           AI bullet writer (streaming)
    github/auth/       GitHub OAuth redirect
    github/callback/   GitHub OAuth callback + import
    stripe/checkout/   Create Stripe checkout session
    stripe/webhook/    Handle Stripe events → upgrade user
  editor/              Main editor page (protected)
  cv/[slug]/           Public resume page

components/
  editor/
    ResumeEditor       Root editor layout + save
    PersonalInfoForm   Name, title, email, bio
    ExperienceForm     Work history + AI bullet writer
    ProjectsForm       GitHub projects
    SkillsForm         Tech stack tags
    ResumePreview      Live preview panel

lib/
  supabase/client      Browser Supabase client
  supabase/server      Server + admin Supabase clients
  stripe               Stripe client + helpers
  github               GitHub data transform

types/index.ts         All TypeScript types
middleware.ts          Auth protection for /editor
supabase/migration.sql Full database schema
```

## Build order (recommended)

| Week | Ship |
|------|------|
| 1 | Auth + editor UI + manual resume form |
| 2 | GitHub OAuth import |
| 3 | AI bullet writer + Stripe |
| 4 | PDF export + public share link |
| Launch | Post on X, Dev.to, Hacker News |
