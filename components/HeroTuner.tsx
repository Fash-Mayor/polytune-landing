"use client";

import { useState } from "react";
import Link from "next/link";
import { languages } from "@/lib/languages";
import { speak } from "@/lib/hooks";
import { trackEvent } from "@/lib/analytics";
import { WaitlistForm } from "./WaitlistForm";

export function HeroTuner() {
  const [index, setIndex] = useState(0);
  const [speakingRate, setSpeakingRate] = useState<number | null>(null);
  const [isSpinning, setIsSpinning] = useState(true);

  const active = languages[index];
  const pct = (index / (languages.length - 1)) * 100;

  const selectLanguage = (nextIndex: number) => {
    if (nextIndex === index) return;
    const nextLang = languages[nextIndex];
    setIndex(nextIndex);
    if (nextLang) {
      trackEvent("Tuner_Language_Changed", {
        language: nextLang.name,
        code: nextLang.code,
        freq: nextLang.freq,
      });
    }
  };

  const handleSpeak = (rate: number) => {
    const ok = speak(active.line.text, active.tts, rate);
    if (!ok) return;
    setSpeakingRate(rate);
    setIsSpinning(true);
    trackEvent("Tuner_Audio_Played", {
      language: active.name,
      rate,
    });
    window.setTimeout(() => {
      setSpeakingRate(null);
    }, rate < 1 ? 3000 : 2100);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-hairline studio-grid"
    >
      {/* Subtle top-edge warm emerald hardware wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.12),transparent_68%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-10 lg:pt-16">
        {/* Top studio telemetry row */}
        {/* <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E897E]">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-signal animate-led" />
            <span>AI Musical Language Learning Platform</span>
          </div>
          <div className="flex items-center gap-4">
            <span>10 Explanation Languages</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden text-signal-bright sm:inline">
              Android Early Access Open
            </span>
          </div>
        </div> */}

        {/* Main poster hero row */}
        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="font-editorial text-[clamp(3.1rem,8.4vw,6.8rem)] leading-[0.93] tracking-[-0.03em] text-bone">
              Your playlist
              <br />
              is the{" "}
              <em className="italic text-signal-bright">syllabus.</em>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-base leading-relaxed text-[#B8B2A6] sm:text-lg">
              PolyTune runs alongside the music apps you already play and turns
              every chorus into a structured lesson — word-by-word AI
              breakdowns, grammar notes, pronunciation scoring, 
              quizzes, and FSRS flashcards.
            </p>
            <div className="mt-6">
              <WaitlistForm variant="compact" source="hero" />
            </div>
          </div>
        </div>

        {/* Interactive Hi-Fi Analog FM Tuner */}
        <div className="mt-14 rounded-3xl border border-hairline bg-chassis shadow-[0_32px_90px_rgba(0,0,0,0.6)]">
          {/* Instrument bezel header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-hairline bg-obsidian px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-signal-bright">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                LIVE TUNER
              </span>
              <span className="font-mono text-xs text-[#9A958A]">
                Drag or tap a frequency to hear how PolyTune breaks down a phrase
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-[#9A958A]">SIGNAL</span>
              <span className="text-sm font-semibold tabular-nums text-bone">
                {active.freq.toFixed(1)}{" "}
                <span className="text-signal-bright">MHz</span>
              </span>
            </div>
          </div>

          {/* Main tuner bay */}
          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
            {/* Spinning vinyl & audio meter */}
            <div className="flex items-center gap-6 lg:col-span-4">
              <button
                type="button"
                onClick={() => setIsSpinning((s) => !s)}
                aria-label={isSpinning ? "Pause vinyl rotation" : "Spin vinyl"}
                className="group relative h-32 w-32 shrink-0 rounded-full vinyl-disc transition-transform hover:scale-[1.03] sm:h-40 sm:w-40"
              >
                <div
                  className={`absolute inset-0 rounded-full vinyl-sheen ${
                    isSpinning ? "animate-vinyl" : "animate-vinyl-paused"
                  }`}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="rounded-full bg-signal px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.18em] text-obsidian">
                    {active.code.toUpperCase()}
                  </span>
                </div>
              </button>

              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A958A]">
                  Tuned Language
                </p>
                <p className="mt-1 font-editorial text-3xl text-bone">
                  {active.name}
                </p>
                <p
                  dir={active.dir}
                  className="mt-0.5 font-mono text-xs text-signal-bright"
                >
                  {active.native} · “{active.song.word}”
                  {active.song.roman ? ` (${active.song.roman})` : ""}
                </p>

                {/* Equalizer bars */}
                <div
                  aria-hidden="true"
                  className="mt-4 flex h-5 items-end gap-1"
                >
                  {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.75, 0.55].map(
                    (h, i) => (
                      <span
                        key={i}
                        style={{
                          height: `${Math.round(h * 100)}%`,
                          animationDelay: `${i * 0.09}s`,
                          animationPlayState:
                            speakingRate !== null ? "running" : "paused",
                        }}
                        className={`w-1 rounded-full transition-colors ${
                          speakingRate !== null
                            ? "bg-signal-bright eq-bar"
                            : "bg-[#2E2D28]"
                        }`}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Active practice phrase readout */}
            <div className="rounded-2xl border border-hairline bg-obsidian p-5 sm:p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A958A]">
                  Original Practice Phrase · {active.scripts}
                </span>
                <Link
                  href={`/learn/${active.slug}`}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal-bright hover:underline"
                >
                  {active.name} Guide ↗
                </Link>
              </div>

              <p
                dir={active.dir}
                className="mt-4 text-2xl font-semibold tracking-tight text-bone sm:text-3xl"
              >
                {active.line.text}
              </p>

              {active.line.roman && (
                <p className="mt-2 font-mono text-sm text-signal-bright">
                  {active.line.roman}
                </p>
              )}

              <p className="mt-2 text-base text-[#A6A094]">
                “{active.line.meaning}”
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#1D1C19] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSpeak(1)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                      speakingRate === 1
                        ? "border-signal bg-signal font-semibold text-obsidian"
                        : "border-hairline bg-[#161614] text-bone hover:border-signal-bright"
                    }`}
                  >
                    <span aria-hidden="true">▶</span>
                    <span>Listen 1.0x</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSpeak(0.7)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                      speakingRate === 0.7
                        ? "border-amber-led bg-amber-led font-semibold text-obsidian"
                        : "border-hairline bg-[#161614] text-bone hover:border-amber-led"
                    }`}
                  >
                    <span aria-hidden="true">🐢</span>
                    <span>Slow 0.7x</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {active.genres.slice(0, 3).map((g) => (
                    <span
                      key={g}
                      className="rounded-md bg-[#161614] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8E897E]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Analog Frequency Dial Rail */}
          <div className="border-t border-hairline bg-[#0F0F0D] px-5 py-5 sm:px-8 rounded-b-3xl">
            <div className="relative">
              {/* Visual tick ruler */}
              <div
                aria-hidden="true"
                className="flex h-7 items-end justify-between px-1"
              >
                {Array.from({ length: 37 }).map((_, i) => {
                  const major = i % 4 === 0;
                  return (
                    <span
                      key={i}
                      className={`w-px ${
                        major ? "h-5 bg-[#4A473F]" : "h-2.5 bg-[#262522]"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Sliding emerald needle */}
              <div
                aria-hidden="true"
                style={{ left: `calc(${pct}% - 1px)` }}
                className="pointer-events-none absolute top-0 h-8 w-0.5 bg-signal shadow-[0_0_12px_#22C55E] transition-[left] duration-200"
              >
                <span className="absolute -left-1.5 -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-obsidian bg-signal-bright" />
              </div>

              {/* Accessible range slider overlaid */}
              <label htmlFor="frequency-tuner" className="sr-only">
                Tune language frequency
              </label>
              <input
                id="frequency-tuner"
                type="range"
                min={0}
                max={languages.length - 1}
                step={1}
                value={index}
                onChange={(e) => selectLanguage(Number(e.target.value))}
                className="absolute inset-0 h-8 w-full cursor-pointer opacity-0"
              />
            </div>

            {/* Station presets */}
            <div className="mt-4 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
              {languages.map((lang, i) => {
                const isActive = i === index;
                return (
                  <button
                    key={lang.slug}
                    type="button"
                    onClick={() => selectLanguage(i)}
                    aria-pressed={isActive}
                    className={`flex flex-col items-center rounded-xl border py-2 font-mono transition ${
                      isActive
                        ? "border-signal bg-signal/15 text-signal-bright"
                        : "border-transparent bg-[#161614] text-[#A6A094] hover:border-hairline hover:text-bone"
                    }`}
                  >
                    <span className="text-[11px] font-semibold">
                      {lang.code.toUpperCase()}
                    </span>
                    <span className="text-[10px]">
                      {lang.freq.toFixed(1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Tactile genre/script ticker strip */}
      <div className="overflow-hidden border-t border-hairline bg-[#0F0F0D] py-3">
        <div className="flex w-max animate-ticker gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9A958A]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8">
              <span>J-Pop & Anime OSTs</span>
              <span className="text-signal">●</span>
              <span>K-Pop & K-R&amp;B</span>
              <span className="text-signal">●</span>
              <span>Reggaeton & Latin Pop</span>
              <span className="text-signal">●</span>
              <span>Chanson & French Rap</span>
              <span className="text-signal">●</span>
              <span>Mandopop</span>
              <span className="text-signal">●</span>
              <span>Bossa Nova & MPB</span>
              <span className="text-signal">●</span>
              <span>Bollywood</span>
              <span className="text-signal">●</span>
              <span>Arabic Pop</span>
              <span className="text-signal">●</span>
              <span>Deutschrap</span>
              <span className="text-signal">●</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
