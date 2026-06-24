import type { AgeGroupId, Language, Puzzle, Stage } from "../types";

/* ---------- Deterministic pseudo-random number generator ---------- */
// Mulberry32: same seed -> same sequence, so puzzles are stable per stage.
function makeRng(seed: number) {
  let s = seed >>> 0;
  return function rng(): number {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

/* ---------- Small reusable vocabulary ---------- */
const colors = {
  en: ["red", "blue", "green", "yellow"],
  ar: ["أحمر", "أزرق", "أخضر", "أصفر"],
  de: ["rot", "blau", "grün", "gelb"],
  emoji: ["🔴", "🔵", "🟢", "🟡"],
};

const shapes = {
  en: ["circle", "square", "triangle", "star"],
  ar: ["دائرة", "مربع", "مثلث", "نجمة"],
  de: ["Kreis", "Quadrat", "Dreieck", "Stern"],
  emoji: ["⚪", "◼️", "🔺", "⭐"],
};

const animals = {
  en: ["cat", "dog", "bird", "fish"],
  ar: ["قطة", "كلب", "عصفور", "سمكة"],
  de: ["Katze", "Hund", "Vogel", "Fisch"],
  emoji: ["🐱", "🐶", "🐦", "🐟"],
};

const fruits = {
  en: ["apple", "banana", "strawberry", "grapes"],
  ar: ["تفاحة", "موزة", "فراولة", "عنب"],
  de: ["Apfel", "Banane", "Erdbeere", "Trauben"],
  emoji: ["🍎", "🍌", "🍓", "🍇"],
};

/* ---------- Phrase helpers per language ---------- */
const phrases = {
  ar: {
    add: (a: number, b: number) => `كم يساوي ${a} + ${b}؟`,
    sub: (a: number, b: number) => `كم يساوي ${a} − ${b}؟`,
    count: (e: string) => `كم عدد ${e} هنا؟`,
    missing: (s: string) => `ما الرقم الناقص؟ ${s}`,
    odd: "أي واحد مختلف عن الباقي؟",
    whichColor: (w: string) => `أي لون هو ${w}؟`,
    whichShape: (w: string) => `أي شكل هو ${w}؟`,
    whichAnimal: (w: string) => `أي حيوان هو ${w}؟`,
    bigger: (a: number, b: number) => `أي رقم أكبر؟ ${a} أم ${b}؟`,
    half: (a: number) => `كم يساوي نصف ${a}؟`,
    double: (a: number) => `كم يساوي ضعف ${a}؟`,
    memory: (e: string) => `تذكّر: ${e}. ما الذي رأيته؟`,
    explainEquals: (n: number) => `الإجابة هي ${n}.`,
  },
  en: {
    add: (a: number, b: number) => `What is ${a} + ${b}?`,
    sub: (a: number, b: number) => `What is ${a} − ${b}?`,
    count: (e: string) => `How many ${e} are here?`,
    missing: (s: string) => `What number is missing? ${s}`,
    odd: "Which one is the odd one out?",
    whichColor: (w: string) => `Which one is ${w}?`,
    whichShape: (w: string) => `Which shape is the ${w}?`,
    whichAnimal: (w: string) => `Which animal is the ${w}?`,
    bigger: (a: number, b: number) => `Which number is bigger? ${a} or ${b}?`,
    half: (a: number) => `What is half of ${a}?`,
    double: (a: number) => `What is double of ${a}?`,
    memory: (e: string) => `Remember: ${e}. What did you see?`,
    explainEquals: (n: number) => `The answer is ${n}.`,
  },
  de: {
    add: (a: number, b: number) => `Was ist ${a} + ${b}?`,
    sub: (a: number, b: number) => `Was ist ${a} − ${b}?`,
    count: (e: string) => `Wie viele ${e} sind hier?`,
    missing: (s: string) => `Welche Zahl fehlt? ${s}`,
    odd: "Welches passt nicht?",
    whichColor: (w: string) => `Welches ist ${w}?`,
    whichShape: (w: string) => `Welche Form ist der ${w}?`,
    whichAnimal: (w: string) => `Welches Tier ist die/der ${w}?`,
    bigger: (a: number, b: number) => `Welche Zahl ist größer? ${a} oder ${b}?`,
    half: (a: number) => `Was ist die Hälfte von ${a}?`,
    double: (a: number) => `Was ist das Doppelte von ${a}?`,
    memory: (e: string) => `Merke dir: ${e}. Was hast du gesehen?`,
    explainEquals: (n: number) => `Die Antwort ist ${n}.`,
  },
};

/* ---------- Difficulty groups by stage ---------- */
export function groupForStage(stageNumber: number): AgeGroupId {
  if (stageNumber <= 20) return "child";
  if (stageNumber <= 40) return "beginner";
  if (stageNumber <= 60) return "smart";
  if (stageNumber <= 80) return "teen";
  return "advanced";
}

// Number ranges scale gently with difficulty but stay simple.
function rangeForGroup(group: AgeGroupId): number {
  switch (group) {
    case "child":
      return 5;
    case "beginner":
      return 10;
    case "smart":
      return 15;
    case "teen":
      return 20;
    case "advanced":
      return 30;
  }
}

/* ---------- Option builders ---------- */
// Build 4 numeric options that include the answer, shuffled deterministically.
function numberOptions(
  rng: () => number,
  answer: number,
  spread: number
): { options: string[]; correctIndex: number } {
  const set = new Set<number>([answer]);
  let guard = 0;
  while (set.size < 4 && guard < 50) {
    guard++;
    const delta = randInt(rng, -spread, spread);
    const v = answer + delta;
    if (v >= 0) set.add(v);
  }
  let i = 0;
  while (set.size < 4) set.add(answer + ++i + spread);
  const arr = Array.from(set);
  shuffle(rng, arr);
  return {
    options: arr.map((n) => String(n)),
    correctIndex: arr.indexOf(answer),
  };
}

// Build 4 options from a 4-item vocabulary, with the correct emoji/word.
function vocabOptions(
  rng: () => number,
  list: string[],
  correctValue: string
): { options: string[]; correctIndex: number } {
  const arr = [...list];
  shuffle(rng, arr);
  return { options: arr, correctIndex: arr.indexOf(correctValue) };
}

function shuffle<T>(rng: () => number, arr: T[]): void {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

/* ---------- Puzzle type catalog ---------- */
const PUZZLE_TYPES = [
  "count",
  "add",
  "sub",
  "missing",
  "odd",
  "color",
  "shape",
  "word",
  "logic",
  "memory",
] as const;

type PuzzleType = (typeof PUZZLE_TYPES)[number];

function buildPuzzle(
  type: PuzzleType,
  rng: () => number,
  lang: Language,
  group: AgeGroupId,
  id: string
): Puzzle {
  const p = phrases[lang];
  const max = rangeForGroup(group);

  switch (type) {
    case "count": {
      const set = pick(rng, [colors, shapes, animals, fruits]);
      const idx = randInt(rng, 0, 3);
      const emoji = set.emoji[idx];
      const n = randInt(rng, 1, Math.min(6, max));
      const word = (set as any)[lang][idx];
      return {
        id,
        type,
        question: `${p.count(word)}\n${emoji.repeat(n)}`,
        ...numberOptions(rng, n, 2),
        explanation: p.explainEquals(n),
      };
    }
    case "add": {
      const a = randInt(rng, 1, max);
      const b = randInt(rng, 1, max);
      return {
        id,
        type,
        question: p.add(a, b),
        ...numberOptions(rng, a + b, 3),
        explanation: p.explainEquals(a + b),
      };
    }
    case "sub": {
      const a = randInt(rng, 1, max);
      const b = randInt(rng, 0, a);
      return {
        id,
        type,
        question: p.sub(a, b),
        ...numberOptions(rng, a - b, 3),
        explanation: p.explainEquals(a - b),
      };
    }
    case "missing": {
      const start = randInt(rng, 0, max);
      const step = randInt(rng, 1, group === "child" ? 2 : 3);
      const seq = [start, start + step, start + 2 * step];
      const hideAt = randInt(rng, 0, 2);
      const answer = seq[hideAt];
      const shown = seq
        .map((v, i) => (i === hideAt ? "__" : String(v)))
        .join(", ");
      return {
        id,
        type,
        question: p.missing(shown),
        ...numberOptions(rng, answer, step + 2),
        explanation: p.explainEquals(answer),
      };
    }
    case "odd": {
      // 3 emojis from one set + 1 from another = the odd one.
      const sets = [colors, shapes, animals, fruits];
      shuffle(rng, sets);
      const main = sets[0];
      const other = sets[1];
      const sameIdx = randInt(rng, 0, 3);
      const oddEmoji = other.emoji[randInt(rng, 0, 3)];
      const opts = [
        main.emoji[(sameIdx + 0) % 4],
        main.emoji[(sameIdx + 1) % 4],
        main.emoji[(sameIdx + 2) % 4],
        oddEmoji,
      ];
      shuffle(rng, opts);
      return {
        id,
        type,
        question: p.odd,
        options: opts,
        correctIndex: opts.indexOf(oddEmoji),
      };
    }
    case "color": {
      const idx = randInt(rng, 0, 3);
      const word = colors[lang][idx];
      const emoji = colors.emoji[idx];
      return {
        id,
        type,
        question: p.whichColor(word),
        ...vocabOptions(rng, colors.emoji, emoji),
        explanation: emoji,
      };
    }
    case "shape": {
      const idx = randInt(rng, 0, 3);
      const word = shapes[lang][idx];
      const emoji = shapes.emoji[idx];
      return {
        id,
        type,
        question: p.whichShape(word),
        ...vocabOptions(rng, shapes.emoji, emoji),
        explanation: emoji,
      };
    }
    case "word": {
      const idx = randInt(rng, 0, 3);
      const word = animals[lang][idx];
      const emoji = animals.emoji[idx];
      return {
        id,
        type,
        question: p.whichAnimal(word),
        ...vocabOptions(rng, animals.emoji, emoji),
        explanation: emoji,
      };
    }
    case "logic": {
      // bigger number / half / double depending on difficulty
      if (group === "child" || group === "beginner") {
        let a = randInt(rng, 1, max);
        let b = randInt(rng, 1, max);
        if (a === b) b = a + 1;
        const answer = Math.max(a, b);
        const opts = [String(a), String(b)];
        shuffle(rng, opts);
        // pad to 4 with nearby distractors
        const padded = numberOptions(rng, answer, 4);
        // ensure both a and b present-ish: fall back to simple 4 options
        return {
          id,
          type,
          question: p.bigger(a, b),
          options: padded.options,
          correctIndex: padded.correctIndex,
          explanation: p.explainEquals(answer),
        };
      } else {
        const even = randInt(rng, 2, Math.floor(max / 2)) * 2;
        const useDouble = rng() > 0.5;
        const answer = useDouble ? even * 2 : even / 2;
        return {
          id,
          type,
          question: useDouble ? p.double(even) : p.half(even),
          ...numberOptions(rng, answer, 4),
          explanation: p.explainEquals(answer),
        };
      }
    }
    case "memory": {
      const set = pick(rng, [animals, fruits, colors, shapes]);
      const idx = randInt(rng, 0, 3);
      const emoji = set.emoji[idx];
      const shown = `${set.emoji[(idx + 1) % 4]} ${emoji} ${set.emoji[(idx + 2) % 4]}`;
      return {
        id,
        type,
        question: p.memory(shown),
        ...vocabOptions(rng, set.emoji, emoji),
        explanation: emoji,
      };
    }
  }
}

/* ---------- Public API ---------- */
export function generateStage(stageNumber: number, language: Language): Stage {
  const group = groupForStage(stageNumber);
  const puzzles: Puzzle[] = [];

  for (let i = 0; i < 10; i++) {
    // Seed combines stage + puzzle index so output is deterministic & stable.
    const rng = makeRng(stageNumber * 1000 + i * 17 + 7);
    const type = PUZZLE_TYPES[(stageNumber + i) % PUZZLE_TYPES.length];
    puzzles.push(
      buildPuzzle(type, rng, language, group, `s${stageNumber}-p${i + 1}`)
    );
  }

  return {
    stageNumber,
    difficultyGroup: group,
    targetAgeLabel: group,
    puzzles,
  };
}

export const TOTAL_STAGES = 100;
