import { absoluteUrl, site } from "./site";
import { faqs } from "./faq";
import { languages, type Language } from "./languages";

export function buildRootGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/PolyTuneLogo.png"),
        },
        founder: {
          "@type": "Person",
          name: site.founder,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: site.email,
          contactType: "customer support",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "MobileApplication",
        "@id": `${site.url}/#app`,
        name: site.name,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Android",
        description: site.description,
        url: site.url,
        image: absoluteUrl("/opengraph-image"),
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: languages.map((l) => l.code),
        featureList: [
          "Word-by-word AI breakdowns and grammar notes in context",
          "Phonetic readings for kanji, Hangul, hanzi, Devanagari, Arabic and more",
          "Song Lessons with CEFR difficulty levels, key vocabulary and 60-second quizzes",
          "AI pronunciation scoring (0-100) with word-level feedback and coaching tips",
          "Four progressive study modes: Learn, Blur Recall, Smart Cloze and Immersion",
          "Tap-to-seek and Chorus A/B looping alongside your music player",
          "FSRS spaced-repetition flashcards with song context and streak tracking",
          "Known Words percentage and Song Mastery progress dashboard",
          "Shareable monthly learning recaps",
        ],
        offers: [
          {
            "@type": "Offer",
            name: "PolyTune Free",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/PreOrder",
          },
          {
            "@type": "Offer",
            name: "PolyTune Pro",
            price: "6.99",
            priceCurrency: "USD",
            availability: "https://schema.org/PreOrder",
          },
        ],
      },
    ],
  };
}

export function buildHomeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${site.url}/#howto`,
        name: "How to learn a language with the music you already play",
        description:
          "A four-step method for turning everyday listening into vocabulary, grammar, listening comprehension and pronunciation gains with PolyTune.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Play any song in your usual music app",
            text: "Start listening on Spotify, YouTube Music or your preferred Android player. PolyTune runs alongside it using media controls without recording your audio.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Dissect words, grammar and tricky bars",
            text: "Double-tap any line for a word-by-word AI breakdown, phonetic reading and grammar note, or set a Chorus A/B loop to repeat a fast passage until your ear catches every word.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Take the 60-second Song Quiz and shadow out loud",
            text: "Check your understanding with a short post-song quiz and record a quick take to receive a 0–100 word-by-word pronunciation score and coaching tip.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Lock words into memory with FSRS flashcards",
            text: "Save key words with one tap. PolyTune schedules spaced-repetition reviews right before you would forget them and tracks your Known Words % on every song.",
          },
        ],
      },
    ],
  };
}

export function buildLanguageGraph(lang: Language) {
  const url = absoluteUrl(`/learn/${lang.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: site.name,
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `Learn ${lang.name} with music`,
            item: url,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `Learn ${lang.name} with Music | ${site.name}`,
        description: lang.intro,
        isPartOf: { "@id": `${site.url}/#website` },
        about: {
          "@type": "Language",
          name: lang.name,
          alternateName: lang.native,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: lang.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}
