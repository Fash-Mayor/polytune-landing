export type Faq = { q: string; a: string };

/**
 * Written as direct question → answer pairs so search engines and AI
 * answer engines can quote them verbatim. Also emitted as FAQPage JSON-LD.
 */
export const faqs: Faq[] = [
  {
    q: "What is PolyTune?",
    a: "PolyTune is an AI language-learning app that turns the songs you already listen to into lessons. It runs alongside your music app and gives you word-by-word breakdowns, grammar notes, pronunciation scoring, song quizzes and spaced-repetition flashcards, with a mastery score for every song you study.",
  },
  {
    q: "How does learning a language with music work?",
    a: "Songs repeat words and phrases, carry natural pronunciation and stick in your memory, which makes them a great source of vocabulary and listening practice. PolyTune adds the structure songs are missing: it explains each line, picks out the key words and grammar, quizzes you, and brings words back in flashcards right before you'd forget them.",
  },
  {
    q: "Which music apps does PolyTune work with?",
    a: "PolyTune works alongside the music apps already on your phone, including Spotify, YouTube Music and other players that show playback controls in your notifications. You keep listening where you always do and PolyTune follows along.",
  },
  {
    q: "Which languages can I learn with PolyTune?",
    a: "You can learn from songs in Japanese, Korean, Mandarin Chinese, Spanish, French, Portuguese, German, Hindi, Arabic, English and more. PolyTune gives readings for scripts like kanji, Hangul, hanzi, Devanagari, Cyrillic and Arabic, and gives its explanations in any of 10 languages: English, Spanish, French, Korean, Japanese, Chinese, Portuguese, German, Arabic or Hindi.",
  },
  {
    q: "Does PolyTune record my music or use my microphone?",
    a: "No. PolyTune never records your music. It reads what's playing from your phone's media controls. The microphone is only used when you choose to do a pronunciation check, and each recording lasts at most 12 seconds.",
  },
  {
    q: "How does the pronunciation check work?",
    a: "Pick a word or line, tap record and sing or say it back. PolyTune's AI scores your take from 0 to 100, marks each word as good, close or missed, and gives you a short tip on what to fix.",
  },
  {
    q: "What is spaced repetition, and why does PolyTune use it?",
    a: "Spaced repetition shows you a word again right before you're likely to forget it, so you spend less time reviewing and remember more. PolyTune uses FSRS, a modern spaced-repetition algorithm, and every flashcard keeps the song line it came from as context.",
  },
  {
    q: "Is PolyTune good for beginners?",
    a: "Yes. Every Song Lesson comes with a difficulty level, so beginners can start with slower, simpler songs. Study modes let you start with full support and gradually hide the help as you improve.",
  },
  {
    q: "Is PolyTune free?",
    a: "PolyTune will have a free plan that covers the core experience every day, plus PolyTune Encore — an optional membership with unlimited Song Lessons, breakdowns and flashcards, AI Pronunciation Coach, Chorus A/B looping, extra study modes, and offline downloads.",
  },
  {
    q: "Is PolyTune available on iPhone?",
    a: "PolyTune launches on Android first. Join the waitlist and we'll let you know when it's available on more platforms.",
  },
  {
    q: "When does PolyTune launch, and what do I get for joining the waitlist?",
    a: "PolyTune is in active testing right now. People on the waitlist get first access to the beta and launch news before anyone else. We only email you about PolyTune, and you can leave the list at any time.",
  },
];
