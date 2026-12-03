"use client";

import { useState } from "react";
import { demoTracks } from "@/lib/demo-data";
import { speak } from "@/lib/hooks";

type StudyMode = "learn" | "blur" | "cloze" | "immersion";
type ConsoleTab = "study" | "quiz" | "shadow";

const STUDY_MODES: { id: StudyMode; label: string; tag: string; hint: string }[] = [
  {
    id: "learn",
    label: "Learn",
    tag: "FULL",
    hint: "Script, phonetic reading, and meaning together.",
  },
  {
    id: "blur",
    label: "Blur Recall",
    tag: "TEST",
    hint: "Meaning stays blurred until you tap to check your ear.",
  },
  {
    id: "cloze",
    label: "Smart Cloze",
    tag: "CATCH",
    hint: "Key vocabulary is masked in the line — tap blanks to reveal.",
  },
  {
    id: "immersion",
    label: "Immersion",
    tag: "RAW",
    hint: "Native script only. Tap any word when you need a peek.",
  },
];

export function StudioDeck() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [tab, setTab] = useState<ConsoleTab>("study");
  const [mode, setMode] = useState<StudyMode>("learn");
  const [selectedTokenId, setSelectedTokenId] = useState<string>(
    demoTracks[0].tokens[0].id,
  );
  const [revealedBlur, setRevealedBlur] = useState(false);
  const [revealedCloze, setRevealedCloze] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({
    "ja-1": true,
  });
  const [loopActive, setLoopActive] = useState(true);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [shadowState, setShadowState] = useState<"idle" | "scanning" | "scored">(
    "scored",
  );

  const track = demoTracks[trackIndex];
  const selectedToken =
    track.tokens.find((t) => t.id === selectedTokenId) ?? track.tokens[0];

  const switchTrack = (nextIdx: number) => {
    setTrackIndex(nextIdx);
    setSelectedTokenId(demoTracks[nextIdx].tokens[0].id);
    setRevealedBlur(false);
    setRevealedCloze({});
    setQuizChoice(null);
    setShadowState("scored");
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const savedInTrack = track.tokens.filter((t) => savedIds[t.id]).length;
  const masteryPct = Math.min(
    100,
    Math.round(52 + (savedInTrack / track.tokens.length) * 48),
  );

  const runShadowDemo = () => {
    setShadowState("scanning");
    window.setTimeout(() => setShadowState("scored"), 1100);
  };

  return (
    <section
      id="studio-deck"
      className="relative border-b border-[#292824] bg-[#0B0B0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#4ADE80]">
              01 · Interactive Studio Deck
            </p>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.02] tracking-tight text-[#F3EFE6] sm:text-6xl">
              Test the study engine{" "}
              <em className="italic text-[#B8B2A6]">right here.</em>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#A6A094] lg:col-span-5">
            No fake static screenshots. Switch training-wheel modes, tap words
            for an AI Deep Dive, save vocabulary to raise your Song Mastery %,
            or try a 60-second quiz and pronunciation score below.
          </p>
        </div>

        {/* Hardware console chassis */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#292824] bg-[#131311] shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
          {/* Top rack: Track selector + Mastery readout */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#292824] bg-[#0F0F0D] px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center gap-2">
              {demoTracks.map((t, i) => {
                const active = i === trackIndex;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => switchTrack(i)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                      active
                        ? "border-[#22C55E] bg-[#22C55E]/15 font-semibold text-[#4ADE80]"
                        : "border-[#292824] bg-[#161614] text-[#9A958A] hover:border-[#423F38] hover:text-[#F3EFE6]"
                    }`}
                  >
                    <span>{t.langCode}</span>
                    <span className="hidden sm:inline">{t.langName}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <span className="rounded-md border border-[#292824] bg-[#161614] px-2.5 py-1 font-mono text-[11px] text-[#B8B2A6]">
                {track.level}
              </span>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D786D]">
                  Song Mastery
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-[#4ADE80]">
                  {masteryPct}%
                </span>
                <div className="hidden h-2 w-20 overflow-hidden rounded-full bg-[#242320] sm:block">
                  <div
                    style={{ width: `${masteryPct}%` }}
                    className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mode / Module switcher tabs */}
          <div
            role="tablist"
            aria-label="PolyTune learning modules"
            className="grid grid-cols-3 border-b border-[#292824] bg-[#131311] font-mono text-xs"
          >
            {[
              {
                id: "study" as const,
                num: "A",
                short: "Study",
                label: "Study Modes & Deep Dive",
              },
              {
                id: "quiz" as const,
                num: "B",
                short: "60s Quiz",
                label: "60s Post-Song Quiz",
              },
              {
                id: "shadow" as const,
                num: "C",
                short: "Voice AI",
                label: "AI Pronunciation Score",
              },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`flex items-center justify-center gap-2 border-b-2 px-2.5 py-4 transition sm:px-3 ${
                    active
                      ? "border-[#22C55E] bg-[#181A17] text-[#F3EFE6]"
                      : "border-transparent text-[#8E897E] hover:bg-[#171715] hover:text-[#F3EFE6]"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[10px] font-bold ${
                      active
                        ? "bg-[#22C55E] text-[#0B0B0A]"
                        : "bg-[#242320] text-[#9A958A]"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden truncate sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* PANEL A: STUDY MODES + WORD DEEP DIVE + CHORUS A/B LOOP */}
          {tab === "study" && (
            <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
              {/* Left 7 cols: Active practice phrase + 4 Study Modes */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                <div>
                  {/* 4 progressive study mode pills */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D786D]">
                      Training Wheels Mode
                    </span>
                    <span className="font-mono text-[11px] text-[#8E897E]">
                      {STUDY_MODES.find((m) => m.id === mode)?.hint}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {STUDY_MODES.map((m) => {
                      const active = mode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setMode(m.id);
                            setRevealedBlur(false);
                            setRevealedCloze({});
                          }}
                          aria-pressed={active}
                          className={`rounded-xl border px-3 py-2.5 text-left transition ${
                            active
                              ? "border-[#22C55E] bg-[#162319] text-[#F3EFE6]"
                              : "border-[#292824] bg-[#0F0F0D] text-[#9A958A] hover:border-[#423F38]"
                          }`}
                        >
                          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4ADE80]">
                            {m.tag}
                          </span>
                          <span className="mt-0.5 block text-xs font-semibold">
                            {m.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Interactive phrase stage */}
                  <div className="mt-5 rounded-2xl border border-[#292824] bg-[#0B0B0A] p-5 sm:p-6">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#7D786D]">
                      <span>{track.title}</span>
                      <span>{track.bpm} BPM</span>
                    </div>

                    {/* Interactive token chips */}
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {track.tokens.map((tok) => {
                        const isSelected = tok.id === selectedToken.id;
                        const isSaved = Boolean(savedIds[tok.id]);
                        const masked =
                          mode === "cloze" && tok.cloze && !revealedCloze[tok.id];

                        return (
                          <button
                            key={tok.id}
                            type="button"
                            onClick={() => {
                              setSelectedTokenId(tok.id);
                              if (masked) {
                                setRevealedCloze((p) => ({
                                  ...p,
                                  [tok.id]: true,
                                }));
                              }
                            }}
                            className={`group relative rounded-xl border px-3.5 py-2 text-left transition ${
                              masked
                                ? "border-dashed border-[#F59E0B] bg-[#F59E0B]/10 text-[#FCD34D] hover:bg-[#F59E0B]/20"
                                : isSelected
                                  ? "border-[#22C55E] bg-[#22C55E]/15 text-[#F3EFE6]"
                                  : "border-[#292824] bg-[#151513] text-[#E6E1D6] hover:border-[#4A473F]"
                            }`}
                          >
                            <span className="block text-xl font-semibold sm:text-2xl">
                              {masked ? "[ tap to catch ]" : tok.surface}
                            </span>
                            {isSaved && !masked && (
                              <span
                                title="Saved to Vocab Deck"
                                className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-[#0B0B0A] bg-[#22C55E]"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Phonetic line */}
                    {mode !== "immersion" && (
                      <p className="mt-4 font-mono text-sm text-[#4ADE80]">
                        {track.roman}
                      </p>
                    )}

                    {/* Translation / Blur reveal */}
                    {mode !== "immersion" && (
                      <div className="mt-3">
                        {mode === "blur" && !revealedBlur ? (
                          <button
                            type="button"
                            onClick={() => setRevealedBlur(true)}
                            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#4A473F] bg-[#161614] px-3.5 py-2 text-sm text-[#B8B2A6] transition hover:border-[#22C55E] hover:text-[#F3EFE6]"
                          >
                            <span className="blur-[4px] select-none">
                              {track.natural}
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4ADE80]">
                              Tap to reveal
                            </span>
                          </button>
                        ) : (
                          <p className="text-base text-[#B8B2A6]">
                            “{track.natural}”
                          </p>
                        )}
                      </div>
                    )}

                    {mode === "immersion" && (
                      <p className="mt-4 font-mono text-xs text-[#7D786D]">
                        Immersion active — tap any word chip above to peek in the
                        Deep Dive panel →
                      </p>
                    )}
                  </div>
                </div>

                {/* Chorus A/B Loop hardware bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#292824] bg-[#0F0F0D] px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setLoopActive((v) => !v)}
                      aria-pressed={loopActive}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                        loopActive
                          ? "border-[#22C55E] bg-[#22C55E] text-[#0B0B0A]"
                          : "border-[#292824] bg-[#1B1B18] text-[#A6A094]"
                      }`}
                    >
                      <span>⇄ A–B LOOP</span>
                    </button>
                    <div>
                      <p className="font-mono text-xs text-[#F3EFE6]">
                        {track.bars} ·{" "}
                        <span
                          className={
                            loopActive ? "text-[#4ADE80]" : "text-[#7D786D]"
                          }
                        >
                          {loopActive ? "Repeating tricky section" : "Standby"}
                        </span>
                      </p>
                      <p className="text-xs text-[#8E897E]">
                        Tap-to-seek any line, or bracket a chorus to shadow on
                        repeat.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(track.original, track.tts, 0.75)}
                    className="rounded-full border border-[#292824] bg-[#161614] px-3.5 py-1.5 font-mono text-xs text-[#F3EFE6] transition hover:border-[#4ADE80]"
                  >
                    ▶ Hear Phrase 0.75x
                  </button>
                </div>
              </div>

              {/* Right 5 cols: AI Word Deep Dive inspector */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#292824] bg-[#0B0B0A] p-5 sm:p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#1D1C19] pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4ADE80]">
                      AI Word Deep Dive
                    </span>
                    <span className="rounded-md bg-[#181815] px-2 py-0.5 font-mono text-[11px] text-[#B8B2A6]">
                      {selectedToken.pos}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-3xl font-semibold text-[#F3EFE6]">
                        {selectedToken.surface}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#4ADE80]">
                        {selectedToken.reading}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#8E897E]">
                        Say it: {selectedToken.phonetic}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speak(selectedToken.surface, track.tts, 0.7)}
                      aria-label={`Hear ${selectedToken.surface} slowly`}
                      className="rounded-xl border border-[#292824] bg-[#161614] px-3 py-2 font-mono text-xs text-[#F3EFE6] hover:border-[#22C55E]"
                    >
                      🔊 0.7x
                    </button>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div className="rounded-xl border border-[#1E1D1A] bg-[#121210] p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D786D]">
                        Meaning in this line
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#F3EFE6]">
                        {selectedToken.meaning}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#1E1D1A] bg-[#121210] p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D786D]">
                        Grammar Note
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#B8B2A6]">
                        {selectedToken.grammar}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#1E1D1A] bg-[#121210] p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D786D]">
                        Whole-Line Pattern
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#9A958A]">
                        {track.grammarNote}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#1D1C19] pt-4">
                  <button
                    type="button"
                    onClick={() => toggleSave(selectedToken.id)}
                    className={`w-full rounded-xl px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      savedIds[selectedToken.id]
                        ? "border border-[#22C55E]/40 bg-[#142218] text-[#4ADE80]"
                        : "bg-[#22C55E] text-[#0B0B0A] hover:bg-[#4ADE80]"
                    }`}
                  >
                    {savedIds[selectedToken.id]
                      ? "✓ Saved to FSRS Flashcards"
                      : "+ Save Word to Vocab Bank"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PANEL B: 60-SECOND POST-SONG QUIZ */}
          {tab === "quiz" && (
            <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full border border-[#22C55E]/40 bg-[#22C55E]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#4ADE80]">
                  Song Lesson · 60s Check
                </span>
                <h3 className="mt-4 font-editorial text-3xl text-[#F3EFE6]">
                  Turn every replay into active recall.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A094]">
                  Each Song Lesson distills the track into its CEFR difficulty
                  badge, 5–8 key words, 2 core grammar patterns, and a quick
                  4–5 question quiz you can finish before the next song starts.
                  Missed words save straight to your review deck.
                </p>
              </div>

              <div className="rounded-2xl border border-[#292824] bg-[#0B0B0A] p-5 sm:p-7 lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D786D]">
                  Question 1 of 4 · {track.langName}
                </p>
                <p className="mt-3 text-lg font-medium text-[#F3EFE6]">
                  {track.quiz.prompt}
                </p>
                <p className="mt-3 rounded-xl border border-[#242320] bg-[#141412] px-4 py-3 font-mono text-base text-[#4ADE80]">
                  {track.quiz.blankLine}
                </p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {track.quiz.options.map((opt, idx) => {
                    const picked = quizChoice === idx;
                    const isCorrect = idx === track.quiz.correctIndex;
                    let cls =
                      "border-[#292824] bg-[#151513] text-[#F3EFE6] hover:border-[#4A473F]";
                    if (quizChoice !== null) {
                      if (isCorrect) {
                        cls =
                          "border-[#22C55E] bg-[#132418] text-[#4ADE80] font-semibold";
                      } else if (picked) {
                        cls = "border-rose-500/70 bg-rose-500/10 text-rose-300";
                      } else {
                        cls = "border-[#1F1E1B] bg-[#10100E] text-[#6F6A60]";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setQuizChoice(idx)}
                        className={`rounded-xl border px-4 py-3 text-left text-sm transition ${cls}`}
                      >
                        <span className="mr-2 font-mono text-xs opacity-60">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {quizChoice !== null && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22C55E]/30 bg-[#121D15] px-4 py-3 text-xs text-[#D6E8DB]">
                    <p>
                      <strong className="text-[#4ADE80]">
                        {quizChoice === track.quiz.correctIndex
                          ? "Spot on! "
                          : "Good try — "}
                      </strong>
                      {track.quiz.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuizChoice(null)}
                      className="font-mono uppercase tracking-[0.14em] text-[#4ADE80] underline"
                    >
                      Reset
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PANEL C: AI PRONUNCIATION SCORING */}
          {tab === "shadow" && (
            <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FCD34D]">
                  Multimodal Voice Coach
                </span>
                <h3 className="mt-4 font-editorial text-3xl text-[#F3EFE6]">
                  Sing or say it back. Know exactly what landed.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A094]">
                  Record a 2–12 second take right inside Deep Dive or Chorus
                  Loop mode. PolyTune scores your pronunciation from 0 to 100,
                  highlights every word as good, close, or missed, and gives a
                  concise mouth, pitch, or rhythm tip.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={runShadowDemo}
                    disabled={shadowState === "scanning"}
                    className="rounded-xl bg-[#22C55E] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#0B0B0A] transition hover:bg-[#4ADE80] disabled:opacity-60"
                  >
                    {shadowState === "scanning"
                      ? "Analyzing Take..."
                      : "● Simulate Shadow Take"}
                  </button>
                  <button
                    type="button"
                    onClick={() => speak(track.original, track.tts, 0.85)}
                    className="rounded-xl border border-[#292824] bg-[#161614] px-4 py-3 font-mono text-xs text-[#F3EFE6] hover:border-[#4A473F]"
                  >
                    ▶ Hear Model Audio
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#292824] bg-[#0B0B0A] p-5 sm:p-7 lg:col-span-7">
                {shadowState === "scanning" ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-12 items-end gap-1.5">
                      {[0.3, 0.7, 1, 0.5, 0.9, 0.6, 0.85, 0.4, 0.95, 0.55].map(
                        (h, i) => (
                          <span
                            key={i}
                            style={{
                              height: `${Math.round(h * 100)}%`,
                              animationDelay: `${i * 0.08}s`,
                            }}
                            className="w-1.5 rounded-full bg-[#4ADE80] eq-bar"
                          />
                        ),
                      )}
                    </div>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#4ADE80]">
                      Scoring syllables &amp; cadence...
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1D1C19] pb-5">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D786D]">
                          Take Result · {track.langName}
                        </p>
                        <p className="mt-1 text-lg font-medium text-[#F3EFE6]">
                          {track.original}
                        </p>
                      </div>
                      <div className="flex items-baseline gap-1 rounded-2xl border border-[#22C55E]/40 bg-[#121F16] px-4 py-2">
                        <span className="font-mono text-3xl font-bold tabular-nums text-[#4ADE80]">
                          {track.shadow.score}
                        </span>
                        <span className="font-mono text-xs text-[#7D8C81]">
                          /100
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {track.shadow.words.map((w) => {
                        const style =
                          w.status === "good"
                            ? "border-[#22C55E]/40 bg-[#22C55E]/10 text-[#6EE7B7]"
                            : w.status === "close"
                              ? "border-[#F59E0B]/50 bg-[#F59E0B]/10 text-[#FCD34D]"
                              : "border-rose-500/50 bg-rose-500/10 text-rose-300";
                        return (
                          <div
                            key={w.text}
                            className={`rounded-xl border px-3.5 py-2 ${style}`}
                          >
                            <span className="block text-base font-semibold">
                              {w.text}
                            </span>
                            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] opacity-85">
                              {w.reading} · {w.status}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 rounded-xl border border-[#1E1D1A] bg-[#131311] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FCD34D]">
                        Coaching Tip
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#D8D3C8]">
                        {track.shadow.tip}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
