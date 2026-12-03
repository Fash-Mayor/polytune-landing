import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/lib/languages";
import { buildLanguageGraph } from "@/lib/jsonld";
import { absoluteUrl, site } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WaitlistForm } from "@/components/WaitlistForm";
import { SpeakPhraseButton } from "@/components/SpeakPhraseButton";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return languages.map((lang) => ({ slug: lang.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lang = getLanguage(slug);
  if (!lang) return {};

  const title = `Learn ${lang.name} with Music`;
  const description = `Learn ${lang.name} (${lang.native}) through ${lang.genres.slice(0, 3).join(", ")} and the songs you love. Word-by-word AI breakdowns, ${lang.scripts.toLowerCase()}, pronunciation scoring, quizzes, and FSRS flashcards.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/learn/${lang.slug}`,
    },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: absoluteUrl(`/learn/${lang.slug}`),
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
    },
  };
}

export default async function LanguageGuidePage({ params }: PageProps) {
  const { slug } = await params;
  const lang = getLanguage(slug);
  if (!lang) notFound();

  const jsonLd = buildLanguageGraph(lang);
  const others = languages.filter((l) => l.slug !== lang.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-[#292824] bg-[#0B0B0A] py-14 sm:py-20 studio-grid">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-xs text-[#8E897E]"
            >
              <Link href="/" className="hover:text-[#F3EFE6]">
                {site.name}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#4ADE80]">
                {lang.freq.toFixed(1)} MHz · {lang.name}
              </span>
            </nav>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p
                  dir={lang.dir}
                  className="font-mono text-xs uppercase tracking-[0.2em] text-[#4ADE80]"
                >
                  {lang.native} · “{lang.song.word}”
                  {lang.song.roman ? ` (${lang.song.roman})` : ""}
                </p>
                <h1 className="mt-3 font-editorial text-5xl leading-[0.98] tracking-tight text-[#F3EFE6] sm:text-7xl">
                  Learn {lang.name} with{" "}
                  <em className="italic text-[#4ADE80]">music.</em>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8B2A6] sm:text-lg">
                  {lang.intro}
                </p>

                <div className="mt-7">
                  <WaitlistForm
                    variant="compact"
                    source={`lang-${lang.slug}`}
                    defaultLanguage={lang.name}
                  />
                </div>
              </div>

              {/* Interactive sample card */}
              <div className="rounded-3xl border border-[#292824] bg-[#131311] p-6 lg:col-span-5">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D786D]">
                  <span>Sample Practice Line</span>
                  <span className="text-[#4ADE80]">
                    {lang.freq.toFixed(1)} MHz
                  </span>
                </div>
                <p
                  dir={lang.dir}
                  className="mt-4 text-2xl font-semibold text-[#F3EFE6]"
                >
                  {lang.line.text}
                </p>
                {lang.line.roman && (
                  <p className="mt-2 font-mono text-sm text-[#4ADE80]">
                    {lang.line.roman}
                  </p>
                )}
                <p className="mt-2 text-sm text-[#A6A094]">
                  “{lang.line.meaning}”
                </p>

                <div className="mt-5 border-t border-[#22211E] pt-4">
                  <SpeakPhraseButton text={lang.line.text} lang={lang.tts} />
                </div>

                <div className="mt-5 border-t border-[#22211E] pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D786D]">
                    Script Support
                  </p>
                  <p className="mt-1 text-xs text-[#B8B2A6]">{lang.scripts}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {lang.genres.map((g) => (
                      <span
                        key={g}
                        className="rounded-md border border-[#292824] bg-[#0B0B0A] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A958A]"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three points in warm liner-note paper */}
        <section className="paper-surface border-b border-[#D9D2C3] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#15803D]">
              Why {lang.name} sticks in song
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {lang.points.map((pt, idx) => (
                <article
                  key={pt.title}
                  className="rounded-2xl border border-[#141412]/15 bg-[#ECE6D9] p-6"
                >
                  <span className="font-mono text-xs font-semibold text-[#15803D]">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-3 font-editorial text-2xl text-[#141412]">
                    {pt.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#47433B]">
                    {pt.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Language-specific FAQs */}
        <section className="border-b border-[#292824] bg-[#0B0B0A] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#4ADE80]">
                  {lang.name} FAQ
                </p>
                <h2 className="mt-3 font-editorial text-3xl text-[#F3EFE6] sm:text-4xl">
                  Common questions about learning {lang.name} with songs.
                </h2>
              </div>
              <div className="divide-y divide-[#22211E] border-y border-[#292824] lg:col-span-8">
                {lang.faqs.map((item) => (
                  <details key={item.q} open className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-[#F3EFE6]">
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#4ADE80] transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-[#A6A094]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Other frequencies */}
            <div className="mt-16 border-t border-[#292824] pt-10">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7D786D]">
                Tune Another Frequency
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/learn/${o.slug}`}
                    className="rounded-full border border-[#292824] bg-[#131311] px-4 py-2 text-xs text-[#B8B2A6] transition hover:border-[#22C55E] hover:text-[#4ADE80]"
                  >
                    <span className="mr-1.5 font-mono text-[10px] opacity-60">
                      {o.freq.toFixed(1)}
                    </span>
                    {o.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
