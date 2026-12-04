import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { languages } from "@/lib/languages";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-obsidian text-[#9A958A]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/PolyTuneLogo.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="text-lg font-semibold tracking-tight text-bone">
                {site.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9A958A]">
              {site.shortDescription}
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A958A]">
              Android Early Access
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A958A]">
              Learn With Music — 10 Frequencies
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {languages.map((lang) => (
                <li key={lang.slug}>
                  <Link
                    href={`/learn/${lang.slug}`}
                    className="group inline-flex items-center gap-2 text-[#B8B2A6] transition-colors hover:text-signal"
                  >
                    <span className="font-mono text-[11px] text-[#9A958A] group-hover:text-signal">
                      {lang.freq.toFixed(1)}
                    </span>
                    <span>Learn {lang.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A958A]">
              Index & Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#waitlist"
                  className="text-[#B8B2A6] transition-colors hover:text-bone"
                >
                  Join the Waitlist
                </Link>
              </li>
              <li>
                <Link
                  href="/#studio-deck"
                  className="text-[#B8B2A6] transition-colors hover:text-bone"
                >
                  Interactive Studio Deck
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-[#B8B2A6] transition-colors hover:text-bone"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[#B8B2A6] transition-colors hover:text-bone"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  className="font-mono text-xs text-[#000000] transition-colors"
                >
                  /llms.txt
                </a>
              </li>
              {/* <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-[#B8B2A6] transition-colors hover:text-signal"
                >
                  {site.email}
                </a>
              </li> */}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1D1C19] pt-8 font-mono text-[11px] uppercase tracking-[0.15em] text-[#9A958A] sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Turn replay value into fluency.</span>
        </div>
      </div>
    </footer>
  );
}
