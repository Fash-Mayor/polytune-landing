import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for the ${site.name} website and waitlist.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-[#0B0B0A] py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#4ADE80]">
            Legal · Terms of Use
          </p>
          <h1 className="mt-3 font-editorial text-4xl text-[#F3EFE6] sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-3 font-mono text-xs text-[#7D786D]">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#B8B2A6] sm:text-base">
            <section>
              <h2 className="font-editorial text-2xl text-[#F3EFE6]">
                1. Early Access &amp; Waitlist
              </h2>
              <p className="mt-2">
                Joining the {site.name} waitlist expresses interest in early
                access to our Android application. Waitlist spots are free,
                carry no purchase obligation, and invitations are sent in waves
                as capacity opens.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-2xl text-[#F3EFE6]">
                2. Intellectual Property
              </h2>
              <p className="mt-2">
                All branding, design, software, and original sample practice
                phrases on this website belong to {site.name}. Third-party music
                player names mentioned on this site remain the trademarks of
                their respective owners; {site.name} is an independent product.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-2xl text-[#F3EFE6]">
                3. Contact
              </h2>
              <p className="mt-2">
                Questions about these terms? Reach out at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-[#4ADE80] underline underline-offset-4"
                >
                  {site.email}
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-12 border-t border-[#292824] pt-6">
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-[0.16em] text-[#4ADE80] hover:underline"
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
