"use client";

import { useState } from "react";
import { languages } from "@/lib/languages";
import { maskEmail, useWaitlist } from "@/lib/waitlist-store";

type WaitlistFormProps = {
  variant: "compact" | "pass";
  source: string;
  defaultLanguage?: string | null;
};

const QUICK_LANGUAGES = [
  "Japanese",
  "Korean",
  "Spanish",
  "French",
  "Mandarin Chinese",
  "Portuguese",
  "German",
  "Hindi",
  "Arabic",
  "English",
];

export function WaitlistForm({
  variant,
  source,
  defaultLanguage = null,
}: WaitlistFormProps) {
  const { state, join, reset } = useWaitlist();
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState<string>(defaultLanguage ?? "");
  const [company, setCompany] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    await join({
      email: email.trim(),
      language: language || defaultLanguage || null,
      source,
      company,
    });
  };

  const copyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* ignore */
    }
  };

  const tunedLang = languages.find(
    (l) => l.name.toLowerCase() === (state.status === "success" ? state.language ?? "" : language).toLowerCase(),
  );

  /* ---------- CONFIRMED STATE ---------- */
  if (state.status === "success") {
    const num = state.position
      ? `#${String(state.position).padStart(4, "0")}`
      : "LOCKED IN";

    if (variant === "compact") {
      return (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-signal/40 bg-[#121D15] px-4 py-3.5 text-sm"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-signal font-mono text-xs font-bold text-obsidian">
              ✓
            </span>
            <div>
              <p className="font-medium text-bone">
                {state.already ? "You're already on the list" : "Pass reserved"} ·{" "}
                <span className="font-mono text-signal-bright">{num}</span>
              </p>
              <p className="font-mono text-[11px] text-[#9A958A]">
                {maskEmail(state.email)}
                {state.language ? ` · ${state.language}` : ""}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A958A] underline underline-offset-4 hover:text-bone"
          >
            Use another email
          </button>
        </div>
      );
    }

    return (
      <div
        role="status"
        className="relative overflow-hidden rounded-3xl border border-signal/45 bg-[#111913] p-6 sm:p-10"
      >
        <span className="ticket-notch-left" aria-hidden="true" />
        <span className="ticket-notch-right" aria-hidden="true" />

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-signal/30 pb-6">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-signal animate-led" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-signal-bright">
              Founding Listener Pass · Confirmed
            </span>
          </div>
          <span className="rounded-full border border-signal/40 bg-signal/15 px-3 py-1 font-mono text-xs font-semibold text-signal-bright">
            PRESSING {num}
          </span>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D8C81]">
              Listener Email
            </p>
            <p className="mt-1 font-mono text-sm text-bone">
              {maskEmail(state.email)}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D8C81]">
              Tuned Station
            </p>
            <p className="mt-1 text-sm font-medium text-bone">
              {state.language
                ? `${state.language}${tunedLang ? ` · ${tunedLang.freq.toFixed(1)} MHz` : ""}`
                : "All 10 Languages"}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D8C81]">
              First Wave
            </p>
            <p className="mt-1 text-sm font-medium text-bone">
              Android Early Access
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyShare}
            className="inline-flex items-center gap-2 rounded-full bg-signal px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition hover:bg-signal-bright"
          >
            {copied ? "Link Copied ✓" : "Share PolyTune With a Friend"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-hairline px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A958A] transition hover:border-[#4A473F] hover:text-bone"
          >
            Register another email
          </button>
        </div>
      </div>
    );
  }

  /* ---------- COMPACT VARIANT (Hero / Language pages) ---------- */
  if (variant === "compact") {
    return (
      <form onSubmit={handleSubmit} className="w-full max-w-xl" noValidate>
        {/* Honeypot field for bots */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-2.5 rounded-2xl border border-hairline bg-chassis p-2 transition-colors focus-within:border-signal/70 sm:flex-row sm:items-center">
          <label htmlFor={`email-${source}`} className="sr-only">
            Email address
          </label>
          <input
            id={`email-${source}`}
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email for early access"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full flex-1 bg-transparent px-3.5 py-2.5 text-sm text-bone placeholder:text-[#9A958A] focus:outline-none"
          />
          <button
            type="submit"
            disabled={state.status === "loading"}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-signal px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-obsidian transition hover:bg-signal-bright disabled:opacity-60"
          >
            {state.status === "loading" ? "Tuning in..." : "Join Waitlist"}
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {state.status === "error" && (
          <p role="alert" className="mt-2.5 text-xs text-rose-400">
            {state.message}
          </p>
        )}

        {/* <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#9A958A]">
          <span>Android first · Free plan at launch</span>
          <span aria-hidden="true">·</span>
          <span>No spam, unsubscribe anytime</span>
        </p> */}
      </form>
    );
  }

  /* ---------- FULL PASS VARIANT (#waitlist) ---------- */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden rounded-3xl border border-hairline bg-chassis p-6 sm:p-10"
    >
      <span className="ticket-notch-left" aria-hidden="true" />
      <span className="ticket-notch-right" aria-hidden="true" />

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-hairline pb-6">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-signal animate-led" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-signal-bright">
            Edition 01 · Founding Listener Pressing Pass
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A958A]">
          ANDROID EARLY ACCESS
        </span>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-editorial text-3xl leading-[1.08] tracking-tight text-bone sm:text-5xl">
            Claim your seat before{" "}
            <em className="italic text-signal-bright">the first drop.</em>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A6A094] sm:text-base">
            PolyTune is in active testing on Android. Join the waitlist for
            first access to the beta, launch updates, and an early-listener
            invite when doors open.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E897E]">
              1. Which language is on your playlist? (optional)
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_LANGUAGES.map((lang) => {
                const active = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(active ? "" : lang)}
                    aria-pressed={active}
                    className={`rounded-full border px-3 py-1.5 text-xs transition ${
                      active
                        ? "border-signal bg-signal/15 font-medium text-signal-bright"
                        : "border-hairline bg-bay text-[#A6A094] hover:border-[#423F38] hover:text-bone"
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <label
              htmlFor={`email-${source}`}
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E897E]"
            >
              2. Where should we send your invite?
            </label>
            <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
              <input
                id={`email-${source}`}
                type="email"
                required
                autoComplete="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full flex-1 rounded-xl border border-hairline bg-obsidian px-4 py-3.5 text-sm text-bone placeholder:text-[#9A958A] focus:border-signal focus:outline-none"
              />
              <button
                type="submit"
                disabled={state.status === "loading"}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-signal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition hover:bg-signal-bright active:scale-[0.98] disabled:opacity-60"
              >
                {state.status === "loading" ? "Reserving..." : "Reserve Pass"}
                <span aria-hidden="true">↗</span>
              </button>
            </div>
            {state.status === "error" && (
              <p role="alert" className="mt-2.5 text-xs text-rose-400">
                {state.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
