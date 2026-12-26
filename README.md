# Wörter

A personal app for learning German from TV series: capture words, translate them, review them with spaced repetition, and learn beginner grammar. It works as an installable PWA and syncs between phone and laptop.

Built with Next.js, Supabase (login and database) and Gemini (translation), hosted on Vercel.

## Set up

1. **Supabase:** create a project, open the SQL Editor and run all of [`supabase/schema.sql`](supabase/schema.sql).
2. **Vercel:** import this repo and add the variables below for Production, then deploy.
3. **Supabase → Authentication → URL Configuration:** set the Site URL to your Vercel address and add `https://your-app.vercel.app/auth/callback` as a redirect URL.
4. **Supabase → Authentication → Users → Add user:** create your account there, because the app has no sign-up page. Turn off new sign-ups, then sign in and install the app to your home screen.

| Variable | Needed | What it is |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Project URL from Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | The anon / publishable key, never the secret key |
| `GEMINI_API_KEY` | Yes | Key from Google AI Studio |
| `CRON_SECRET` | Yes | Any long random string; protects the daily keep-alive |
| `OPENROUTER_API_KEY` | No | Backup translator when Gemini fails |
| `GEMINI_MODEL`, `OPENROUTER_MODEL` | No | Override the default models |
| `ALLOWED_EMAILS` | No | Comma-separated emails allowed to translate |

## Run locally

```bash
pnpm install
cp .env.local.example .env.local   # then fill it in
pnpm dev
pnpm test
```

Grammar lessons are plain content in [`src/lib/grammar-lessons.ts`](src/lib/grammar-lessons.ts).
