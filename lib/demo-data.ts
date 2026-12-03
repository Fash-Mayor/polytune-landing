/**
 * Original practice lines written exclusively for the PolyTune interactive
 * web console. None of these lines come from real copyrighted songs.
 */

export type DemoToken = {
  id: string;
  surface: string;
  reading: string;
  phonetic: string;
  pos: string;
  meaning: string;
  grammar: string;
  isKey?: boolean;
  cloze?: boolean;
};

export type DemoTrack = {
  id: string;
  langCode: string;
  langName: string;
  tts: string;
  level: string;
  bpm: number;
  title: string;
  mood: string;
  bars: string;
  original: string;
  roman: string;
  natural: string;
  literal: string;
  grammarNote: string;
  tokens: DemoToken[];
  quiz: {
    prompt: string;
    blankLine: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  shadow: {
    score: number;
    words: { text: string; reading: string; status: "good" | "close" | "missed" }[];
    tip: string;
  };
};

export const demoTracks: DemoTrack[] = [
  {
    id: "ja-midnight",
    langCode: "JA",
    langName: "Japanese",
    tts: "ja-JP",
    level: "N4 · B1",
    bpm: 124,
    title: "Session 01 · Tokyo Late Train",
    mood: "Synth City-Pop Study Phrase",
    bars: "BARS 12 — 16",
    original: "夜明けまで君と走りたい",
    roman: "yoake made kimi to hashiritai",
    natural: "I want to run with you until dawn",
    literal: "Dawn-until · you-with · run-want",
    grammarNote:
      "Verb stem + たい (-tai) expresses personal desire ('want to do'). Here 走る (hashiru, to run) drops -ru → 走り + たい = 走りたい.",
    tokens: [
      {
        id: "ja-1",
        surface: "夜明け",
        reading: "よあけ · yoake",
        phonetic: "yoh-ah-keh",
        pos: "Noun",
        meaning: "dawn, daybreak",
        grammar: "Compound of 夜 (night) + 明け (opening/clearing).",
        isKey: true,
        cloze: true,
      },
      {
        id: "ja-2",
        surface: "まで",
        reading: "made",
        phonetic: "mah-deh",
        pos: "Particle",
        meaning: "until, up to",
        grammar: "Marks the endpoint in time or space.",
      },
      {
        id: "ja-3",
        surface: "君",
        reading: "きみ · kimi",
        phonetic: "kee-mee",
        pos: "Pronoun",
        meaning: "you (intimate / poetic)",
        grammar: "Very common in Japanese music; warmer and more personal than あなた.",
        isKey: true,
      },
      {
        id: "ja-4",
        surface: "と",
        reading: "to",
        phonetic: "toh",
        pos: "Particle",
        meaning: "with, together with",
        grammar: "Links a companion performing the action alongside you.",
      },
      {
        id: "ja-5",
        surface: "走りたい",
        reading: "はしりたい · hashiritai",
        phonetic: "hah-shee-ree-tai",
        pos: "Verb (-tai)",
        meaning: "want to run",
        grammar: "Dictionary form 走る (hashiru) + -たい desire suffix.",
        isKey: true,
        cloze: true,
      },
    ],
    quiz: {
      prompt: "Which phrase completes '___まで君と走りたい' (until dawn)?",
      blankLine: "[  ?  ] まで 君と 走りたい",
      options: ["夜明け (yoake)", "約束 (yakusoku)", "明日 (ashita)", "世界 (sekai)"],
      correctIndex: 0,
      explanation: "夜明け (yoake) literally means 'the opening of night' — dawn.",
    },
    shadow: {
      score: 91,
      words: [
        { text: "夜明け", reading: "yoake", status: "good" },
        { text: "まで", reading: "made", status: "good" },
        { text: "君と", reading: "kimi to", status: "good" },
        { text: "走りたい", reading: "hashiritai", status: "close" },
      ],
      tip: "Clean pitch drop on yo-A-ke. Lighten the 'r' tap in ha-shi-ri-tai so it sits closer to a soft 'd' than an English 'r'.",
    },
  },
  {
    id: "ko-night",
    langCode: "KO",
    langName: "Korean",
    tts: "ko-KR",
    level: "TOPIK II · A2",
    bpm: 112,
    title: "Session 02 · Seoul Neon Walk",
    mood: "K-R&B Study Phrase",
    bars: "BARS 08 — 12",
    original: "너와 함께 밤을 달려",
    roman: "neowa hamkke bameul dallyeo",
    natural: "Running through the night with you",
    literal: "You-with · together · night-(obj) · run",
    grammarNote:
      "와/과 means 'with/and'. Because 너 (neo) ends in a vowel, it takes 와 → 너와. The casual ending 달려 (from 달리다) is standard in pop choruses.",
    tokens: [
      {
        id: "ko-1",
        surface: "너와",
        reading: "neowa",
        phonetic: "nuh-wah",
        pos: "Pronoun + Particle",
        meaning: "with you",
        grammar: "너 (casual 'you') + 와 (comitative 'with' after a vowel).",
        isKey: true,
      },
      {
        id: "ko-2",
        surface: "함께",
        reading: "hamkke",
        phonetic: "hahm-kkeh",
        pos: "Adverb",
        meaning: "together",
        grammar: "Slightly more poetic than 같이 (gachi); appears constantly in songs.",
        isKey: true,
        cloze: true,
      },
      {
        id: "ko-3",
        surface: "밤을",
        reading: "bameul",
        phonetic: "bah-meul",
        pos: "Noun + Object",
        meaning: "the night (object)",
        grammar: "밤 (night) + 을 (object marker after a consonant).",
        isKey: true,
      },
      {
        id: "ko-4",
        surface: "달려",
        reading: "dallyeo",
        phonetic: "dahl-lyuh",
        pos: "Verb (casual)",
        meaning: "run / running",
        grammar: "From 달리다 (dallida). Double ㄹ creates a crisp liquid 'l' glide.",
        isKey: true,
        cloze: true,
      },
    ],
    quiz: {
      prompt: "What does '함께' (hamkke) add to '너와 ___ 밤을 달려'?",
      blankLine: "너와 [  ?  ] 밤을 달려",
      options: ["slowly", "together", "forever", "quietly"],
      correctIndex: 1,
      explanation: "함께 (hamkke) means 'together', reinforcing 너와 (with you).",
    },
    shadow: {
      score: 88,
      words: [
        { text: "너와", reading: "neowa", status: "good" },
        { text: "함께", reading: "hamkke", status: "close" },
        { text: "밤을", reading: "bameul", status: "good" },
        { text: "달려", reading: "dallyeo", status: "good" },
      ],
      tip: "Great flow on bameul dallyeo. Give the tense ㄲ in ham-kke a crisp, unaspirated stop without extra breath.",
    },
  },
  {
    id: "es-sunrise",
    langCode: "ES",
    langName: "Spanish",
    tts: "es-ES",
    level: "DELE · B1",
    bpm: 98,
    title: "Session 03 · Coastline Subjunctive",
    mood: "Latin Pop Study Phrase",
    bars: "BARS 16 — 20",
    original: "Bailamos hasta que salga el sol",
    roman: "bai-LA-mos AS-ta ke SAL-ga el sol",
    natural: "We dance until the sun comes up",
    literal: "We-dance · until-that · comes-out (subj.) · the sun",
    grammarNote:
      "After 'hasta que' referring to a future event that hasn't happened yet, Spanish switches to the subjunctive: salir → salga.",
    tokens: [
      {
        id: "es-1",
        surface: "Bailamos",
        reading: "bailar (1st pl.)",
        phonetic: "bye-LAH-mohs",
        pos: "Verb",
        meaning: "we dance",
        grammar: "Present indicative of bailar (also used for 'let's dance' vibe).",
        isKey: true,
      },
      {
        id: "es-2",
        surface: "hasta que",
        reading: "conjunction",
        phonetic: "AHS-tah keh",
        pos: "Conjunction",
        meaning: "until",
        grammar: "Triggers the subjunctive mood when pointing to an anticipated moment.",
        isKey: true,
        cloze: true,
      },
      {
        id: "es-3",
        surface: "salga",
        reading: "salir (subj.)",
        phonetic: "SAHL-gah",
        pos: "Verb (Subjunctive)",
        meaning: "rises / comes out",
        grammar: "Irregular present subjunctive of salir (built from yo-form salgo).",
        isKey: true,
        cloze: true,
      },
      {
        id: "es-4",
        surface: "el sol",
        reading: "noun phrase",
        phonetic: "ehl sohl",
        pos: "Noun",
        meaning: "the sun",
        grammar: "Masculine singular noun; subject placed after the verb for rhythm.",
      },
    ],
    quiz: {
      prompt: "Why does 'salir' become 'salga' after 'hasta que' here?",
      blankLine: "Bailamos hasta que [  ?  ] el sol",
      options: [
        "It's in the past tense",
        "Future time clause triggers subjunctive",
        "It agrees with 'bailamos'",
        "It's a regional slang form",
      ],
      correctIndex: 1,
      explanation: "'Hasta que' + an event that hasn't happened yet requires the present subjunctive (salga).",
    },
    shadow: {
      score: 94,
      words: [
        { text: "Bailamos", reading: "bai-LA-mos", status: "good" },
        { text: "hasta que", reading: "AS-ta ke", status: "good" },
        { text: "salga", reading: "SAL-ga", status: "good" },
        { text: "el sol", reading: "el sol", status: "good" },
      ],
      tip: "Silent 'h' in hasta nailed! Keep the 'l' in sol light and forward against your upper teeth.",
    },
  },
];

export type FlashcardSample = {
  id: string;
  lang: string;
  term: string;
  reading: string;
  meaning: string;
  contextMasked: string;
  contextFull: string;
  contextTranslation: string;
  intervals: { again: string; good: string; easy: string };
};

export const sampleFlashcards: FlashcardSample[] = [
  {
    id: "fc-1",
    lang: "Japanese",
    term: "夜明け",
    reading: "yoake · yoh-ah-keh",
    meaning: "dawn, daybreak",
    contextMasked: "［ ＿＿＿ ］まで君と走りたい",
    contextFull: "夜明けまで君と走りたい",
    contextTranslation: "I want to run with you until dawn",
    intervals: { again: "10m", good: "4d", easy: "14d" },
  },
  {
    id: "fc-2",
    lang: "Korean",
    term: "함께",
    reading: "hamkke · hahm-kkeh",
    meaning: "together",
    contextMasked: "너와 [ ___ ] 밤을 달려",
    contextFull: "너와 함께 밤을 달려",
    contextTranslation: "Running through the night with you",
    intervals: { again: "10m", good: "6d", easy: "18d" },
  },
  {
    id: "fc-3",
    lang: "Spanish",
    term: "salga",
    reading: "salir · present subjunctive",
    meaning: "comes out / rises",
    contextMasked: "Bailamos hasta que [ ___ ] el sol",
    contextFull: "Bailamos hasta que salga el sol",
    contextTranslation: "We dance until the sun comes up",
    intervals: { again: "10m", good: "5d", easy: "16d" },
  },
];
