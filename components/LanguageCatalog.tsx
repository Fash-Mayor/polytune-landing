import Link from "next/link";
import { explanationLanguages, languages } from "@/lib/languages";

export function LanguageCatalog() {
  return (
    <section
      id="languages"
      className="border-b border-hairline bg-obsidian py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-bright">
              03 · Frequency Catalog · 10 × 10 Matrix
            </p>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.02] tracking-tight text-[#B8B2A6] sm:text-6xl">
              Learn{" "}
              <em className="italic text-bone">in your own language.</em>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#A6A094] lg:col-span-5">
            PolyTune isn&apos;t English-only. Get word breakdowns, grammar
            notes, quizzes, and pronunciation guides explained in any of{" "}
            <strong className="font-medium text-bone">
              10 supported languages
            </strong>{" "}
            — from Spanish to Japanese, Korean to Hindi, Arabic to German.
          </p>
        </div>

        {/* Archival catalog index table */}
        <div className="mt-12 divide-y divide-[#22211E] border-y border-hairline">
          {languages.map((lang) => (
            <Link
              key={lang.slug}
              href={`/learn/${lang.slug}`}
              className="group grid grid-cols-12 items-center gap-3 py-4 transition-colors hover:bg-chassis sm:px-4"
            >
              <span className="col-span-2 font-mono text-xs tabular-nums text-[#9A958A] group-hover:text-signal-bright sm:col-span-1">
                {lang.freq.toFixed(1)}
              </span>

              <div className="col-span-6 flex items-baseline gap-3 sm:col-span-4">
                <span className="font-editorial text-xl text-bone transition-colors group-hover:text-signal-bright sm:text-2xl">
                  {lang.name}
                </span>
                <span
                  dir={lang.dir}
                  className="font-mono text-xs text-[#9A958A]"
                >
                  {lang.native}
                </span>
              </div>

              <div className="hidden col-span-5 flex-wrap gap-1.5 sm:flex">
                {lang.genres.slice(0, 3).map((genre) => (
                  <span
                    key={genre}
                    className="rounded-md border border-[#242320] bg-chassis px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8E897E]"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <span className="col-span-4 text-right font-mono text-xs uppercase tracking-[0.14em] text-[#8E897E] transition-colors group-hover:text-bone sm:col-span-2">
                Guide <span aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </div>

        {/* Language-to-language banner */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline bg-chassis px-5 py-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal-bright">
            Explanations Available In
          </span>
          <p className="text-sm text-[#B8B2A6]">
            {explanationLanguages.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
