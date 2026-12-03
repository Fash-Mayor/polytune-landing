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
            ? "border-[#22C55E] bg-[#22C55E] font-semibold text-[#0B0B0A]"
            : "border-[#292824] bg-[#161614] text-[#F3EFE6] hover:border-[#4ADE80]"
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
            ? "border-[#F59E0B] bg-[#F59E0B] font-semibold text-[#0B0B0A]"
            : "border-[#292824] bg-[#161614] text-[#F3EFE6] hover:border-[#F59E0B]"
        }`}
      >
        <span aria-hidden="true">🐢</span>
        <span>Slow 0.7x</span>
      </button>
    </div>
  );
}
