# PolyTune Landing Page

<a href="https://www.polytune.app" target="_blank">
Polytune.app
</a>

Marketing, waitlist, and SEO/AEO site for **PolyTune** — a musical AI language learning platform that turns the songs you already listen to into structured language lessons.

## Highlights

- **Interactive Analog FM Tuner (`HeroTuner`)**: Tune across 10 languages (88.3–105.9 MHz) with live Web Speech API playback at `1.0x` and `0.7x`.
- **Interactive Studio Deck (`StudioDeck`)**: Live test drive of PolyTune's 4 progressive Study Modes (`Learn`, `Blur Recall`, `Smart Cloze`, `Immersion`), AI Word Deep Dive, Chorus A/B Loop, Song Quiz, and AI Pronunciation Scoring.
- **Liner Notes & FSRS Flashcard Demo (`LinerNotesSection`)**: Flip flashcards, rate `Again / Good / Easy`, and watch Song Mastery climb live.
- **Waitlist API (`/api/waitlist`)**: Email validation, honeypot spam protection, rate limiting, and plug-and-play Supabase persistence (`supabase/waitlist.sql`) with a local JSON fallback in development.
- **SEO & AEO Ready**: `sitemap.ts`, `robots.ts` (allowing search and AI crawlers), `manifest.ts`, dynamic `/llms.txt`, programmatic `opengraph-image.tsx` & `twitter-image.tsx`, JSON-LD (`Organization`, `WebSite`, `MobileApplication`, `FAQPage`, `HowTo`, `BreadcrumbList`), and 10 statically generated `/learn/[slug]` language guides.

## Local Development

```bash
npm install
npm run dev
```

## Production Setup

Copy `.env.example` to `.env.local` (or set environment variables in Vercel/your host):

- `NEXT_PUBLIC_SITE_URL` — your canonical production URL (e.g. `https://polytune.app`)
- `SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` — run `supabase/waitlist.sql` in your Supabase SQL Editor to store waitlist signups persistently.
- `NEXT_PUBLIC_POSTHOG_KEY` & `NEXT_PUBLIC_POSTHOG_HOST` — optional PostHog Project API key and ingest host (`https://us.i.posthog.com` or `https://eu.i.posthog.com`) for cookieless web analytics via the built-in `/ingest` reverse proxy.
