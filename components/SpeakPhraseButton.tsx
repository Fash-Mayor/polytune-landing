"use client";

import { useState } from "react";
import { speak } from "@/lib/hooks";

type SpeakPhraseButtonProps = {
  text: string;
  lang: string;
};

export function SpeakPhraseButton({ text, lang }: SpeakPhraseButtonProps) {
  const [rate, setRate] = useState<number | null>(null);

  const play = (speed: number) => {
    const ok = speak(text, lang, speed);
    if (!ok) return;
    setRate(speed);
    window.setTimeout(() => setRate(null), speed < 1 ? 2800 : 1900);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => play(1)}
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
          rate === 1
            ? "border-signal bg-signal font-semibold text-obsidian"
            : "border-hairline bg-[#161614] text-bone hover:border-signal-bright"
        }`}
      >
        <span aria-hidden="true">▶</span>
        <span>Listen 1.0x</span>
      </button>
      <button
        type="button"
        onClick={() => play(0.7)}
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
          rate === 0.7
            ? "border-amber-led bg-amber-led font-semibold text-obsidian"
            : "border-hairline bg-[#161614] text-bone hover:border-amber-led"
        }`}
      >
        <span aria-hidden="true">🐢</span>
        <span>Slow 0.7x</span>
      </button>
    </div>
  );
}
