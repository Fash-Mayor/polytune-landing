export type LanguageFaq = { q: string; a: string };

export type Language = {
  slug: string;
  code: string;
  name: string;
  native: string;
  dir?: "rtl";
  tts: string;
  /** Station on the homepage tuner (FM MHz). */
  freq: number;
  song: { word: string; roman?: string };
  line: { text: string; roman?: string; meaning: string };
  scripts: string;
  genres: string[];
  intro: string;
  points: { title: string; body: string }[];
  faqs: LanguageFaq[];
};

/**
 * Sample lines are original, written for this site. They are not taken
 * from any real song.
 */
export const languages: Language[] = [
  {
    slug: "japanese",
    code: "ja",
    name: "Japanese",
    native: "日本語",
    tts: "ja-JP",
    freq: 88.3,
    song: { word: "歌", roman: "uta" },
    line: {
      text: "夜明けまで君と走りたい",
      roman: "yoake made kimi to hashiritai",
      meaning: "I want to run with you until dawn",
    },
    scripts: "Hiragana, katakana and kanji, with Hepburn romaji readings",
    genres: ["J-pop", "J-rock", "Anime openings", "Vocaloid", "City pop"],
    intro:
      "Japanese songs are packed with the particles, verb endings and casual speech that textbooks introduce slowly. PolyTune breaks every line into words, gives you a reading for every kanji and explains the grammar holding it together. That anime opening you've looped forty times can finally teach you something.",
    points: [
      {
        title: "Kanji with the reading attached",
        body: "Every word comes with its reading in kana and romaji, so unfamiliar kanji stop being a wall.",
      },
      {
        title: "Grammar you can hum",
        body: "Patterns like 〜たい (want to), 〜ている and casual plain forms turn up in real context, explained in the language you speak.",
      },
      {
        title: "Say it like the singer",
        body: "Hear any word slowed down, then record yourself and get a score for every word.",
      },
    ],
    faqs: [
      {
        q: "Can I learn Japanese from anime songs?",
        a: "Yes. Anime openings and J-pop are full of everyday vocabulary, casual speech and common grammar, and you hear them on repeat. PolyTune turns each song into key words, grammar patterns and a quick quiz, then keeps the words in a spaced-repetition deck so they stick.",
      },
      {
        q: "Do I need to read hiragana before I start?",
        a: "No. Every word in PolyTune comes with a romaji reading. Many learners pick up kana just by seeing it next to romaji in songs they already know.",
      },
      {
        q: "Is Japanese music good for beginners?",
        a: "PolyTune gives every song a difficulty level, so you can start with slower, simpler songs and work up to fast, wordy tracks.",
      },
    ],
  },
  {
    slug: "korean",
    code: "ko",
    name: "Korean",
    native: "한국어",
    tts: "ko-KR",
    freq: 90.1,
    song: { word: "노래", roman: "norae" },
    line: {
      text: "너와 함께 밤을 달려",
      roman: "neowa hamkke bameul dallyeo",
      meaning: "Running through the night with you",
    },
    scripts: "Hangul, with Latin-letter romanization",
    genres: ["K-pop", "K-R&B", "K-indie", "K-drama OSTs", "Korean hip-hop"],
    intro:
      "K-pop is one of the biggest ways into Korean anywhere in the world. You can learn Hangul in an afternoon, but particles, verb endings and speech levels need real exposure. PolyTune gets you that exposure from the songs you already stream, one line at a time.",
    points: [
      {
        title: "Particles, decoded",
        body: "See exactly what 을/를, 은/는 and 와/과 are doing in each line, without memorising tables.",
      },
      {
        title: "Verb endings in context",
        body: "Casual, polite and poetic endings get explained the moment they show up in a chorus.",
      },
      {
        title: "Pronounce it right",
        body: "Romanization for every word, slowed-down audio and an AI score when you sing it back.",
      },
    ],
    faqs: [
      {
        q: "Can you really learn Korean through K-pop?",
        a: "K-pop alone won't make you fluent, but it's a great source of vocabulary and listening practice that you'll actually stick with. PolyTune adds the structure: word breakdowns, grammar notes, quizzes and flashcards built from each song.",
      },
      {
        q: "Do I need to know Hangul?",
        a: "No. Every word comes with romanization. Seeing Hangul next to its sound in songs you love is one of the fastest ways to learn to read it.",
      },
      {
        q: "Does PolyTune help with Korean pronunciation?",
        a: "Yes. You can hear any word, slow it down and record yourself. PolyTune scores your take word by word and tells you what to fix.",
      },
    ],
  },
  {
    slug: "mandarin-chinese",
    code: "zh",
    name: "Mandarin Chinese",
    native: "中文",
    tts: "zh-CN",
    freq: 92.5,
    song: { word: "歌", roman: "gē" },
    line: {
      text: "我们一起唱到天亮",
      roman: "wǒmen yìqǐ chàng dào tiānliàng",
      meaning: "We sing together until daybreak",
    },
    scripts: "Chinese characters (hanzi), with pinyin readings",
    genres: ["Mandopop", "C-pop", "Chinese hip-hop", "Drama OSTs", "Campus folk"],
    intro:
      "Mandarin can look intimidating, and songs make it gentler. Characters repeat, phrases come back in every chorus, and the melody helps you remember. PolyTune adds pinyin and a word-by-word breakdown to each line, so characters start to feel familiar.",
    points: [
      {
        title: "Characters with pinyin",
        body: "Every word comes with its pinyin reading, so you can follow along before you can read.",
      },
      {
        title: "Words, not just characters",
        body: "PolyTune splits lines into real words like 一起 and 天亮 and explains what each one means in that line.",
      },
      {
        title: "Hear the real tones",
        body: "Melody bends tones in songs, so you can also hear each word spoken on its own and record yourself.",
      },
    ],
    faqs: [
      {
        q: "Can you learn Chinese tones from songs?",
        a: "Singing often overrides tones, so songs are better for vocabulary and listening than for tones. That's why PolyTune lets you hear each word spoken on its own and record yourself for pronunciation feedback.",
      },
      {
        q: "Does PolyTune show pinyin?",
        a: "Yes. Every word comes with a pinyin reading next to the characters, plus what it means in that line.",
      },
      {
        q: "What Chinese music is best for learning?",
        a: "Ballads and slower Mandopop are a great start, with clear vocals, repeated choruses and everyday vocabulary. PolyTune rates each song's difficulty so you can pick your level.",
      },
    ],
  },
  {
    slug: "spanish",
    code: "es",
    name: "Spanish",
    native: "Español",
    tts: "es-ES",
    freq: 94.7,
    song: { word: "canción" },
    line: {
      text: "Bailamos hasta que salga el sol",
      meaning: "We dance until the sun comes up",
    },
    scripts: "Latin alphabet",
    genres: ["Reggaeton", "Latin pop", "Bachata", "Salsa", "Regional Mexican"],
    intro:
      "Spanish-language music tops charts all over the world, and it's full of the real spoken Spanish that classrooms skip: slang, contractions and a subjunctive in every other chorus. PolyTune turns those songs into lessons, so you finally understand what you've been singing.",
    points: [
      {
        title: "The subjunctive, finally",
        body: "Hear it in real lines like “hasta que salga el sol” and get a plain explanation of why it's there.",
      },
      {
        title: "Slang and local flavour",
        body: "Informal words and regional expressions get explained in context as they come up.",
      },
      {
        title: "Keep up with fast flows",
        body: "Loop a tricky verse, slow down a word, then sing it back for a score.",
      },
    ],
    faqs: [
      {
        q: "Can I learn Spanish by listening to reggaeton?",
        a: "Reggaeton is fast and full of slang, so it works best with breakdowns. PolyTune explains each line, explains informal words and builds flashcards from the vocabulary so you actually keep it.",
      },
      {
        q: "Which Spanish songs are best for beginners?",
        a: "Slower Latin pop and ballads with clear vocals are a good place to start. PolyTune gives every song a difficulty level so you can choose what fits.",
      },
      {
        q: "Does PolyTune work with Spanish from Latin America and Spain?",
        a: "Yes. PolyTune works with Spanish songs from anywhere, and its AI breakdowns explain informal or regional words in the context of the line.",
      },
    ],
  },
  {
    slug: "french",
    code: "fr",
    name: "French",
    native: "Français",
    tts: "fr-FR",
    freq: 96.3,
    song: { word: "chanson" },
    line: {
      text: "On danse jusqu'au bout de la nuit",
      meaning: "We dance until the end of the night",
    },
    scripts: "Latin alphabet",
    genres: ["Chanson", "French rap", "Pop urbaine", "Afropop", "Électro"],
    intro:
      "French is written one way and sung another. Liaisons, dropped letters and casual “on” instead of “nous” make real French hard to catch. Songs train your ear, and PolyTune shows you what's actually being said, line by line.",
    points: [
      {
        title: "Hear the liaisons",
        body: "Phonetic guides show how words run together when they're sung.",
      },
      {
        title: "Casual French, explained",
        body: "“On” for “we”, the dropped “ne”, slang in rap verses, all explained the moment they appear.",
      },
      {
        title: "Shadow the singer",
        body: "Record a line and get word-by-word pronunciation feedback.",
      },
    ],
    faqs: [
      {
        q: "Is learning French with songs effective?",
        a: "Yes, especially for listening. Songs repeat phrases and give you natural pronunciation. PolyTune adds explanations, quizzes and spaced-repetition flashcards so the words stay with you.",
      },
      {
        q: "Can PolyTune help with French pronunciation?",
        a: "You can hear words slowed down and record yourself. PolyTune scores your take word by word and gives you short coaching tips.",
      },
      {
        q: "What French music is good for learners?",
        a: "Chanson and slower pop have clear diction. French rap is great for advanced learners who want slang. PolyTune shows each song's difficulty so you know what you're getting into.",
      },
    ],
  },
  {
    slug: "portuguese",
    code: "pt",
    name: "Portuguese",
    native: "Português",
    tts: "pt-BR",
    freq: 98.1,
    song: { word: "canção" },
    line: {
      text: "A gente canta até o sol nascer",
      meaning: "We sing until the sun rises",
    },
    scripts: "Latin alphabet",
    genres: ["MPB", "Bossa nova", "Sertanejo", "Funk carioca", "Fado"],
    intro:
      "From bossa nova to sertanejo, there's Portuguese music everywhere, and it's packed with the expressions people really use, like “a gente” for “we”. PolyTune unpacks each line so you learn Portuguese the way it's actually spoken.",
    points: [
      {
        title: "Portuguese as it's spoken",
        body: "Colloquial forms like “a gente”, “tá” and “pra” get explained in context.",
      },
      {
        title: "Nasal sounds, practised",
        body: "Hear words slowly and get scored on tricky sounds like “ão”.",
      },
      {
        title: "Brazil and Portugal",
        body: "Learn from Brazilian and European Portuguese music alike.",
      },
    ],
    faqs: [
      {
        q: "Can I learn Brazilian Portuguese with music?",
        a: "Yes. Brazilian music is full of everyday, informal Portuguese. PolyTune breaks each line into words, explains the grammar and saves vocabulary to a spaced-repetition deck.",
      },
      {
        q: "Is bossa nova good for learning Portuguese?",
        a: "Its relaxed tempo and clear vocals make it a great place to start. PolyTune rates each song's difficulty so you can move on to faster genres when you're ready.",
      },
      {
        q: "Does PolyTune help with Portuguese pronunciation?",
        a: "Yes. Listen to any word at normal or slow speed, then record yourself for a word-by-word score.",
      },
    ],
  },
  {
    slug: "german",
    code: "de",
    name: "German",
    native: "Deutsch",
    tts: "de-DE",
    freq: 99.9,
    song: { word: "Lied" },
    line: {
      text: "Wir tanzen, bis die Sonne aufgeht",
      meaning: "We dance until the sun comes up",
    },
    scripts: "Latin alphabet",
    genres: ["Deutschrap", "German pop", "Schlager", "Indie", "Techno-pop"],
    intro:
      "German grammar has a reputation, but songs make it stick. Separable verbs, word order and cases show up in every chorus. PolyTune breaks each line down so “aufgeht” stops being a mystery.",
    points: [
      {
        title: "Separable verbs, unpacked",
        body: "See how “aufgehen” splits apart, and why the verb lands at the end of “bis die Sonne aufgeht”.",
      },
      {
        title: "Cases in context",
        body: "Grammar notes explain articles and endings as they appear, not in tables.",
      },
      {
        title: "Rap-speed listening",
        body: "Loop the fast parts and slow down any word.",
      },
    ],
    faqs: [
      {
        q: "Can you learn German through music?",
        a: "Music is one of the most enjoyable ways to build German vocabulary and listening skills. PolyTune adds grammar notes, quizzes and flashcards to every song so you learn while you listen.",
      },
      {
        q: "Is Deutschrap good for learning German?",
        a: "For intermediate and advanced learners, yes. It's full of slang and natural speech. Beginners may prefer slower pop, and PolyTune shows each song's difficulty.",
      },
      {
        q: "Does PolyTune explain German grammar?",
        a: "Yes. Each line comes with a grammar note covering things like word order, cases and separable verbs.",
      },
    ],
  },
  {
    slug: "hindi",
    code: "hi",
    name: "Hindi",
    native: "हिन्दी",
    tts: "hi-IN",
    freq: 101.7,
    song: { word: "गीत", roman: "gīt" },
    line: {
      text: "हम सुबह तक साथ गाएँगे",
      roman: "ham subah tak sāth gāenge",
      meaning: "We'll sing together until morning",
    },
    scripts: "Devanagari, with Latin-letter readings",
    genres: ["Bollywood soundtracks", "Indi-pop", "Ghazal", "Hindi indie", "Filmi"],
    intro:
      "Bollywood soundtracks are how millions of people around the world first hear Hindi. PolyTune gives you a Latin-letter reading for every word in Devanagari, explains the grammar and saves the vocabulary to a flashcard deck.",
    points: [
      {
        title: "Devanagari with readings",
        body: "Follow every line in Latin letters while you learn the script.",
      },
      {
        title: "Postpositions and verb forms",
        body: "Understand words like “tak” (until) and future endings like “-enge” in context.",
      },
      {
        title: "Say it right",
        body: "Hear words slowly, then record yourself for a pronunciation score.",
      },
    ],
    faqs: [
      {
        q: "Can I learn Hindi from Bollywood songs?",
        a: "Yes. Film songs use everyday and poetic Hindi with lots of repetition. PolyTune breaks each line into words, explains the grammar and turns the vocabulary into flashcards.",
      },
      {
        q: "Do I need to read Devanagari?",
        a: "No. Every word has a Latin-letter reading, so you can start right away and learn the script as you go.",
      },
      {
        q: "Can PolyTune explain songs in Hindi?",
        a: "Yes. Hindi is one of the 10 languages PolyTune can give its explanations in.",
      },
    ],
  },
  {
    slug: "arabic",
    code: "ar",
    name: "Arabic",
    native: "العربية",
    dir: "rtl",
    tts: "ar-SA",
    freq: 103.5,
    song: { word: "أغنية", roman: "ughniya" },
    line: {
      text: "سنغني معاً حتى الصباح",
      roman: "sanughannī maʿan ḥattā ṣ-ṣabāḥ",
      meaning: "We will sing together until morning",
    },
    scripts: "Arabic script (right to left), with Latin-letter readings",
    genres: ["Arabic pop", "Khaleeji", "Egyptian pop", "Mahraganat", "Raï"],
    intro:
      "Arabic script leaves out most short vowels, which makes songs hard to follow at first. PolyTune gives you a full Latin-letter reading for every word, explains the grammar and turns the vocabulary into flashcards.",
    points: [
      {
        title: "Every vowel, spelled out",
        body: "Readings show the short vowels that the script usually leaves out.",
      },
      {
        title: "Dialects in the wild",
        body: "Songs bring Egyptian, Levantine and Gulf Arabic, and the breakdowns explain each line in context.",
      },
      {
        title: "Practise the hard sounds",
        body: "Record yourself and get feedback on every word.",
      },
    ],
    faqs: [
      {
        q: "Can I learn Arabic with music?",
        a: "Yes. Music is a motivating way to build Arabic vocabulary and train your ear. PolyTune adds readings, grammar notes, quizzes and flashcards to every song.",
      },
      {
        q: "Do Arabic songs use Modern Standard Arabic or dialects?",
        a: "Many popular songs are in a dialect such as Egyptian, Levantine or Gulf Arabic, while some use Modern Standard Arabic. Either way, PolyTune explains what each line means in context.",
      },
      {
        q: "Does PolyTune show romanization for Arabic?",
        a: "Yes. Every word gets a Latin-letter reading, including the short vowels the script leaves out.",
      },
    ],
  },
  {
    slug: "english",
    code: "en",
    name: "English",
    native: "English",
    tts: "en-US",
    freq: 105.9,
    song: { word: "song" },
    line: {
      text: "We'll sing it till the morning light",
      meaning: "We will keep singing until the sun comes up",
    },
    scripts: "Latin alphabet",
    genres: ["Pop", "Hip-hop", "R&B", "Rock", "Indie"],
    intro:
      "English songs are the world's most common accidental language course. PolyTune turns them into a real one, with breakdowns of slang, contractions and idioms explained in Spanish, French, Korean, Japanese, Chinese, Portuguese, German, Arabic or Hindi.",
    points: [
      {
        title: "Contractions and slang",
        body: "“Gonna”, “wanna”, “ain't” and idioms get explained when they come up.",
      },
      {
        title: "Explanations in your language",
        body: "Get every breakdown in one of nine other languages.",
      },
      {
        title: "Accent practice",
        body: "Sing a line back and get word-by-word pronunciation feedback.",
      },
    ],
    faqs: [
      {
        q: "Is learning English with songs effective?",
        a: "Songs are great for listening, pronunciation and everyday vocabulary. PolyTune adds structure to them with breakdowns, quizzes and spaced-repetition flashcards.",
      },
      {
        q: "Which languages can explanations be in?",
        a: "Spanish, French, Korean, Japanese, Chinese (Simplified), Portuguese, German, Arabic or Hindi.",
      },
      {
        q: "Is PolyTune good for ESL learners?",
        a: "Yes. Every song gets a difficulty level, so you can start with clear, slower songs and work up to fast rap verses.",
      },
    ],
  },
];

export const getLanguage = (slug: string) =>
  languages.find((l) => l.slug === slug);

/** The 10 languages PolyTune can explain songs in. */
export const explanationLanguages = languages.map((l) => l.name);
