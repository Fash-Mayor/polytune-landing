/**
 * Single source of truth for brand + SEO copy.
 * Set NEXT_PUBLIC_SITE_URL in your hosting env to your real domain
 * (e.g. https://polytune.app) so canonical URLs, the sitemap and
 * Open Graph images all point at the right place.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://polytune.app";

export const site = {
  name: "PolyTune",
  url: rawUrl.replace(/\/+$/, ""),
  tagline: "Your playlist is the syllabus.",
  title: "PolyTune: Learn a language through the music you love",
  shortDescription:
    "Turn the songs you already play into language lessons. Word-by-word breakdowns, pronunciation scoring, and flashcards built from your music.",
  description:
    "PolyTune is an AI language-learning app that turns the songs you already listen to into lessons: word-by-word breakdowns, grammar notes, pronunciation scoring, 60-second song quizzes, spaced-repetition flashcards and a mastery score for every song. Join the Android waitlist.",
  email: "mayowasamson03@gmail.com",
  founder: "Mayowa Samson",
  locale: "en_US",
  themeColor: "#0B0B0C",
  accent: "#22C55E",
  keywords: [
    "learn languages with music",
    "learn a language through songs",
    "language learning app",
    "AI language tutor",
    "learn Japanese with songs",
    "learn Korean with K-pop",
    "learn Spanish with music",
    "music language learning app",
    "song-based language learning",
    "pronunciation practice app",
    "spaced repetition flashcards",
    "FSRS flashcards",
    "learn vocabulary from songs",
    "PolyTune",
  ],
} as const;

export const absoluteUrl = (path = "/") =>
  `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
