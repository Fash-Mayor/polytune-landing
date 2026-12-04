import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center bg-obsidian px-5 py-24 studio-grid">
        <div className="max-w-lg text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-bright">
            Signal Lost · 404 MHz
          </p>
          <h1 className="mt-4 font-editorial text-5xl text-bone sm:text-6xl">
            Nothing broadcasting on this frequency.
          </h1>
          <p className="mt-4 text-sm text-[#A6A094] sm:text-base">
            Dial back to the main station to explore the interactive studio deck
            or reserve your spot on the waitlist.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition hover:bg-signal-bright"
            >
              Return to PolyTune ↗
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
