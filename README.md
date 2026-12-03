# FocusFlow

FocusFlow is an AI-assisted planning and study application for Infomatrix Asia.

## Requirements

- Node.js 20 or newer
- npm

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Stage 0

This stage provides the localized Next.js App Router shell, light/dark/system themes,
gamification constants, environment template, and Tailwind setup.

Only public Supabase configuration may use `NEXT_PUBLIC_` variables. Gemini and
Supabase service-role secrets must remain server-only.
