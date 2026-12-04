import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, and protects waitlist and application data.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-obsidian py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-bright">
            Legal · Privacy Policy
          </p>
          <h1 className="mt-3 font-editorial text-4xl text-bone sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 font-mono text-xs text-[#9A958A]">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#B8B2A6] sm:text-base">
            <section>
              <h2 className="font-editorial text-2xl text-bone">
                1. Waitlist Information
              </h2>
              <p className="mt-2">
                When you join the {site.name} waitlist on this website, we
                collect the email address you submit and, if you choose to share
                it, your preferred learning language. We use this information
                solely to send early-access invitations and product launch
                updates. We never sell or rent your email address.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-2xl text-bone">
                2. Media Controls &amp; Microphone Use in the App
              </h2>
              <p className="mt-2">
                The {site.name} Android app uses system media-session controls
                to stay in sync with your music player. It never records your
                music playback. Microphone access is strictly optional and used
                only when you explicitly tap record for a short pronunciation
                check (up to 12 seconds).
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-2xl text-bone">
                3. Website Analytics
              </h2>
              <p className="mt-2">
                This website uses privacy-friendly, cookieless PostHog analytics
                to understand page visits and which interactive demos visitors
                explore. Analytics run in memory-only mode without setting
                advertising cookies, and we never send your email address or
                sell visitor data to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-2xl text-bone">
                4. Removal &amp; Contact
              </h2>
              <p className="mt-2">
                You may request deletion of your waitlist email or ask any
                privacy question at any time by emailing{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-signal-bright underline underline-offset-4"
                >
                  {site.email}
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-12 border-t border-hairline pt-6">
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-[0.16em] text-signal-bright hover:underline"
            >
              ← Back to {site.name}
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
