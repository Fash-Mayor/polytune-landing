"use client";

import { useState } from "react";
import { sampleFlashcards } from "@/lib/demo-data";
import { trackEvent } from "@/lib/analytics";

export function LinerNotesSection() {
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [mastery, setMastery] = useState(64);
  const [lastInterval, setLastInterval] = useState<string | null>(null);

  const card = sampleFlashcards[cardIndex];

  const handleRate = (rating: "again" | "good" | "easy") => {
    const bump = rating === "easy" ? 9 : rating === "good" ? 6 : 2;
    setMastery((m) => Math.min(98, m + bump));
    setReviewedCount((c) => c + 1);
    setLastInterval(card.intervals[rating]);
    setFlipped(false);
    setCardIndex((i) => (i + 1) % sampleFlashcards.length);
    trackEvent("Flashcard_Rated", {
      language: card.lang,
      rating,
    });
  };

  return (
    <section
      id="liner-notes"
      className="paper-surface border-b border-[#D9D2C3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Liner-note masthead */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#166534]">
              02 · Liner Notes · Side A / Side B
            </p>
            <h2 className="mt-3 max-w-3xl font-editorial text-4xl leading-[1.02] tracking-tight text-ink sm:text-6xl">
              How a three-minute song becomes{" "}
              <em className="italic">permanent memory.</em>
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            <p>CAT. NO. PT-001</p>
            <p className="mt-1">33⅓ RPM · FSRS-4.5 ENGINE</p>
          </div>
        </div>

        {/* SIDE A: 3-track progression */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            {
              side: "A1",
              time: "00:00",
              title: "Play in the app you already use",
              body: "Keep listening on Spotify, YouTube Music, or your usual Android player. PolyTune reads playback controls from your media session—never recording your audio.",
              badge: "Zero catalog lock-in",
            },
            {
              side: "A2",
              time: "00:48",
              title: "Dissect, slow down & loop the chorus",
              body: "Double-tap any line for a word-by-word breakdown, phonetic guide, and grammar note. Single-tap to jump back, or set an A–B loop on the fast bars until your ear locks in.",
              badge: "Tap-to-seek · A/B Loop",
            },
            {
              side: "A3",
              time: "01:55",
              title: "Drop the training wheels as you improve",
              body: "Move from full Learn mode to Blur Recall, Smart Cloze (Listen & Catch), and raw Immersion. Follow up with a Song Quiz and 0–100 AI pronunciation coaching.",
              badge: "4 Study Modes + Voice AI",
            },
          ].map((track) => (
            <article
              key={track.side}
              className="flex flex-col justify-between rounded-2xl border border-ink/15 bg-[#ECE6D9]/80 p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-ink/10 pb-3 font-mono text-xs text-ink-muted">
                  <span className="font-semibold text-ink">
                    TRACK {track.side}
                  </span>
                  <span>{track.time}</span>
                </div>
                <h3 className="mt-5 font-editorial text-2xl leading-snug text-ink">
                  {track.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#47433B]">
                  {track.body}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-ink/10">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#166534]">
                  ● {track.badge}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* SIDE B: Interactive FSRS Flashcard + Song Mastery + Monthly Recap */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive FSRS Cloze Flashcard */}
          <div className="rounded-3xl border border-ink/15 bg-ink p-6 text-bone sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4 font-mono text-xs">
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-signal px-2 py-0.5 font-bold text-obsidian">
                  TRACK B1
                </span>
                <span className="text-[#A6A094]">
                  FSRS-4.5 SPACED REPETITION
                </span>
              </div>
              <span className="text-signal-bright">
                {card.lang} · Card {cardIndex + 1}/{sampleFlashcards.length}
              </span>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E897E]">
                {flipped
                  ? "Back — Rate how easily you recalled it"
                  : "Front — Recall the missing word in song context"}
              </p>

              <div className="mt-4 rounded-2xl border border-hairline bg-obsidian p-6">
                <p className="text-2xl font-semibold text-bone sm:text-3xl">
                  {flipped ? card.contextFull : card.contextMasked}
                </p>
                <p className="mt-2 text-sm text-[#9A958A]">
                  “{card.contextTranslation}”
                </p>

                {flipped ? (
                  <div className="mt-5 border-t border-[#1E1D1A] pt-4">
                    <p className="text-xl font-semibold text-signal-bright">
                      {card.term}{" "}
                      <span className="font-mono text-xs font-normal text-[#9A958A]">
                        ({card.reading})
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-[#E5E0D5]">
                      {card.meaning}
                    </p>
                  </div>
                ) : (
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setFlipped(true)}
                      className="rounded-xl bg-signal px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-obsidian transition hover:bg-signal-bright"
                    >
                      Flip Card to Reveal
                    </button>
                  </div>
                )}
              </div>

              {/* FSRS Rating Buttons */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {(
                  [
                    {
                      key: "again",
                      label: "Again",
                      hint: card.intervals.again,
                      cls: "border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20",
                    },
                    {
                      key: "good",
                      label: "Good",
                      hint: card.intervals.good,
                      cls: "border-signal/40 bg-signal/10 text-signal-bright hover:bg-signal/20",
                    },
                    {
                      key: "easy",
                      label: "Easy",
                      hint: card.intervals.easy,
                      cls: "border-sky-400/40 bg-sky-400/10 text-sky-300 hover:bg-sky-400/20",
                    },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    disabled={!flipped}
                    onClick={() => handleRate(btn.key)}
                    className={`rounded-xl border px-3 py-2.5 font-mono text-xs transition disabled:cursor-not-allowed disabled:opacity-35 ${btn.cls}`}
                  >
                    <span className="block font-semibold">{btn.label}</span>
                    <span className="mt-0.5 block text-[10px]">
                      Next: {btn.hint}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8E897E]">
                <span>
                  Reviews this session:{" "}
                  <strong className="text-bone">{reviewedCount}</strong>
                </span>
                <span>
                  {lastInterval
                    ? `Scheduled next review in ${lastInterval}`
                    : "Flip & rate a card to see FSRS scheduling"}
                </span>
              </div>
            </div>
          </div>

          {/* Right column: Song Mastery + Shareable Monthly Recap */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-ink/15 bg-[#ECE6D9] p-6 sm:p-7">
              <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                <span className="font-semibold text-ink">TRACK B2</span>
                <span>KNOWN WORDS %</span>
              </div>
              <h3 className="mt-4 font-editorial text-2xl text-ink">
                Watch every song turn green.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#47433B]">
                Words promote automatically from <em>Learning</em> to{" "}
                <em>Known</em> as your FSRS stability crosses 14 days—giving
                every song in your library a real comprehension percentage.
              </p>

              {/* Live Mastery meter responding to flashcard ratings */}
              <div className="mt-5 rounded-2xl border border-ink/15 bg-[#F7F4EC] p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-ink">
                    Current Track Mastery
                  </span>
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#166534]">
                    {mastery}%
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
                  <div
                    style={{ width: `${mastery}%` }}
                    className="h-full rounded-full bg-[#16A34A] transition-all duration-500"
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Smart daily nudges fire only when cards are due
                </p>
              </div>
            </div>

            {/* Shareable Monthly Recap mini-card */}
            <div className="rounded-3xl border border-ink/15 bg-[#19141E] p-6 text-bone">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#C4B5FD]">
                <span>Monthly Learning Recap</span>
                <span>Shareable Card</span>
              </div>
              <p className="mt-3 font-editorial text-2xl leading-snug text-bone">
                “94 Korean words learned from 14 songs this month.”
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-xs">
                <div className="rounded-xl bg-white/5 p-2.5">
                  <span className="block text-[10px] text-[#A1A1AA]">
                    STREAK
                  </span>
                  <span className="font-semibold text-signal-bright">18 days</span>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5">
                  <span className="block text-[10px] text-[#A1A1AA]">
                    MASTERED
                  </span>
                  <span className="font-semibold text-[#FCD34D]">88% top</span>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5">
                  <span className="block text-[10px] text-[#A1A1AA]">
                    FLASHCARD REVIEW
                  </span>
                  <span className="font-semibold text-[#FB7185]">42 flashcards</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
