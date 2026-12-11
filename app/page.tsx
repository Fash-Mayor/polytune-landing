import { SiteHeader } from "@/components/SiteHeader";
import { HeroTuner } from "@/components/HeroTuner";
import { StudioDeck } from "@/components/StudioDeck";
import { LinerNotesSection } from "@/components/LinerNotesSection";
import { LanguageCatalog } from "@/components/LanguageCatalog";
import { WaitlistForm } from "@/components/WaitlistForm";
import { FaqSection } from "@/components/FaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { buildHomeGraph } from "@/lib/jsonld";

export default function HomePage() {
  const homeGraph = buildHomeGraph();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeGraph) }}
      />
      <SiteHeader />

      <main className="flex-1">
        <HeroTuner />
        <StudioDeck />
        <LinerNotesSection />
        <LanguageCatalog />

        {/* 04 · Free vs. PolyTune Encore + Founding Listener Pressing Pass Waitlist */}
        <section
          id="waitlist"
          className="relative border-b border-hairline bg-obsidian py-20 sm:py-28 studio-grid"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(34,197,94,0.10),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-bright">
                  04 · Early Access Waitlist
                </p>
                <p className="mt-2 text-sm text-[#A6A094]">
                  Generous free daily plan at launch. PolyTune Encore unlocks
                  unlimited lessons, breakdowns, flashcards, Chorus A/B looping,
                  Smart Cloze &amp; Immersion modes, offline downloads, and AI
                  Pronunciation Coach.
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A958A]">
                <span className="rounded-full border border-hairline bg-chassis px-3 py-1 text-bone">
                  Free Tier Included
                </span>
                <span className="rounded-full border border-signal/30 bg-[#121D15] px-3 py-1 text-signal-bright">
                  Android Beta First
                </span>
              </div>
            </div>

            <WaitlistForm variant="pass" source="main-pass" />
          </div>
        </section>

        <FaqSection />
      </main>

      <SiteFooter />
    </>
  );
}
