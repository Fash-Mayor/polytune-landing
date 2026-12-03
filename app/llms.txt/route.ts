import { absoluteUrl, site } from "@/lib/site";
import { faqs } from "@/lib/faq";
import { explanationLanguages, languages } from "@/lib/languages";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Product Overview",
    `- Name: ${site.name}`,
    `- Category: Musical AI Language Learning Platform (Android mobile app, early access waitlist open)`,
    `- Website: ${site.url}`,
    `- Contact: ${site.email}`,
    `- Explanation Languages (10): ${explanationLanguages.join(", ")}`,
    "",
    "## Core Learning Capabilities",
    "- Runs alongside existing Android music players (Spotify, YouTube Music, and other media-session players) without recording user audio.",
    "- Word-by-word AI Deep Dive: part of speech, phonetic syllable guides, literal vs. natural meaning, and contextual grammar notes.",
    "- Song Lessons & 60-Second Quizzes: CEFR/difficulty rating per song, key vocabulary, core grammar patterns, and interactive recall checks.",
    "- Four Progressive Study Modes: Learn (full support), Blur Recall, Smart Cloze (Listen & Catch), and Immersion.",
    "- Tap-to-Seek & Chorus A/B Looping: repeat tricky bars and fast passages until your ear catches every word.",
    "- AI Pronunciation Scoring: record a 2–12 second take to receive a 0–100 overall score, word-level feedback (good, close, missed), and short coaching tips.",
    "- FSRS-4.5 Spaced Repetition Flashcards: one-tap vocabulary saving with song-line context, daily streaks, and smart reminders when cards are due.",
    "- Known Words % & Song Mastery: automatic promotion from Learning to Known as FSRS stability grows, plus shareable monthly learning recaps.",
    "",
    "## Pricing Summary",
    "- Free Plan: Daily core study experience, Song Lessons, breakdowns, spaced-repetition flashcards, and Blur Recall.",
    "- PolyTune Pro: Unlimited Song Lessons, breakdowns, and flashcards, Chorus A/B looping, Smart Cloze & Immersion modes, full Song Mastery tracking, and up to 30 daily AI pronunciation checks.",
    "",
    "## Language Guides",
    ...languages.map(
      (l) =>
        `- [Learn ${l.name} (${l.native}) with music](${absoluteUrl(`/learn/${l.slug}`)}): ${l.scripts}. Genres: ${l.genres.join(", ")}.`,
    ),
    "",
    "## Frequently Asked Questions",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Legal & Links",
    `- [Home & Waitlist](${absoluteUrl("/")})`,
    `- [Privacy Policy](${absoluteUrl("/privacy")})`,
    `- [Terms of Use](${absoluteUrl("/terms")})`,
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
