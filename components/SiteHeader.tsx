import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#292824] bg-[#0B0B0A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label={`${site.name} home`}
        >
          <Image
            src="/PolyTuneLogo.png"
            alt=""
            width={34}
            height={34}
            className="h-8 w-8 object-contain transition-transform duration-300 group-hover:rotate-12"
            priority
          />
          <div className="flex items-baseline gap-2.5">
            <span className="text-lg font-semibold tracking-tight text-[#F3EFE6]">
              {site.name}
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A958A] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] animate-led" />
              FM 88.3–105.9
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm text-[#B8B2A6] md:flex"
        >
          <Link
            href="/#studio-deck"
            className="transition-colors hover:text-[#F3EFE6]"
          >
            Studio Deck
          </Link>
          <Link
            href="/#liner-notes"
            className="transition-colors hover:text-[#F3EFE6]"
          >
            How It Works
          </Link>
          <Link
            href="/#languages"
            className="transition-colors hover:text-[#F3EFE6]"
          >
            Languages
          </Link>
          <Link href="/#faq" className="transition-colors hover:text-[#F3EFE6]">
            FAQ
          </Link>
        </nav>

        <Link
          href="/#waitlist"
          className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/50 bg-[#22C55E] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0A] transition-all hover:bg-[#4ADE80] active:scale-[0.98]"
        >
          <span>Join Waitlist</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
