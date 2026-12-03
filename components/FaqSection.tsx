import { faqs } from "@/lib/faq";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-b border-[#292824] bg-[#0B0B0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#4ADE80]">
              05 · Straight Answers
            </p>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.04] tracking-tight text-[#F3EFE6] sm:text-5xl">
              Questions people actually{" "}
              <em className="italic text-[#B8B2A6]">ask.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9A958A]">
              How PolyTune runs alongside your music player, how FSRS flashcards
              and pronunciation scoring work, and what&apos;s coming at launch.
            </p>
          </div>

          <div className="divide-y divide-[#22211E] border-y border-[#292824] lg:col-span-8">
            {faqs.map((item, idx) => (
              <details
                key={item.q}
                open={idx < 2}
                className="group py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-[#F3EFE6] sm:text-lg">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#292824] font-mono text-xs text-[#9A958A] transition-transform duration-200 group-open:rotate-45 group-open:border-[#22C55E] group-open:text-[#4ADE80]"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#A6A094] sm:text-base">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
