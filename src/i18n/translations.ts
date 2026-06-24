import type { Language } from "../types";

export interface UIStrings {
  appTitle: string;
  appDescription: string;
  start: string;
  continue: string;
  chooseLanguage: string;
  chooseAge: string;
  stage: string;
  puzzle: string;
  of: string;
  correct: string;
  wrong: string;
  next: string;
  stageResult: string;
  score: string;
  retry: string;
  nextStage: string;
  locked: string;
  back: string;
  stars: string;
  // age groups
  child: string;
  beginner: string;
  smart: string;
  teen: string;
  advanced: string;
  // age ranges
  childRange: string;
  beginnerRange: string;
  smartRange: string;
  teenRange: string;
  advancedRange: string;
}

export const translations: Record<Language, UIStrings> = {
  ar: {
    appTitle: "ألعاب الأعمار",
    appDescription: "ألعاب تفكير بسيطة وممتعة لكل الأعمار.",
    start: "ابدأ",
    continue: "متابعة",
    chooseLanguage: "اختر اللغة",
    chooseAge: "اختر المستوى",
    stage: "المرحلة",
    puzzle: "السؤال",
    of: "من",
    correct: "صحيح! 🎉",
    wrong: "خطأ 😅",
    next: "التالي",
    stageResult: "نتيجة المرحلة",
    score: "النتيجة",
    retry: "إعادة المحاولة",
    nextStage: "المرحلة التالية",
    locked: "مقفل",
    back: "رجوع",
    stars: "النجوم",
    child: "طفل",
    beginner: "مبتدئ",
    smart: "طفل ذكي",
    teen: "مراهق",
    advanced: "متقدم بسيط",
    childRange: "٤–٦ سنوات",
    beginnerRange: "٧–٩ سنوات",
    smartRange: "١٠–١٢ سنة",
    teenRange: "١٣–١٥ سنة",
    advancedRange: "١٦+ سنة",
  },
  en: {
    appTitle: "Age Games",
    appDescription: "Simple and fun thinking games for every age.",
    start: "Start",
    continue: "Continue",
    chooseLanguage: "Choose language",
    chooseAge: "Choose level",
    stage: "Stage",
    puzzle: "Puzzle",
    of: "of",
    correct: "Correct! 🎉",
    wrong: "Wrong 😅",
    next: "Next",
    stageResult: "Stage result",
    score: "Score",
    retry: "Retry",
    nextStage: "Next stage",
    locked: "Locked",
    back: "Back",
    stars: "Stars",
    child: "Child",
    beginner: "Beginner",
    smart: "Smart Kid",
    teen: "Teen",
    advanced: "Advanced Simple",
    childRange: "4–6 years",
    beginnerRange: "7–9 years",
    smartRange: "10–12 years",
    teenRange: "13–15 years",
    advancedRange: "16+ years",
  },
  de: {
    appTitle: "Age Games",
    appDescription: "Einfache und lustige Denkspiele für jedes Alter.",
    start: "Start",
    continue: "Weiter",
    chooseLanguage: "Sprache wählen",
    chooseAge: "Level wählen",
    stage: "Stufe",
    puzzle: "Rätsel",
    of: "von",
    correct: "Richtig! 🎉",
    wrong: "Falsch 😅",
    next: "Weiter",
    stageResult: "Ergebnis der Stufe",
    score: "Punkte",
    retry: "Wiederholen",
    nextStage: "Nächste Stufe",
    locked: "Gesperrt",
    back: "Zurück",
    stars: "Sterne",
    child: "Kind",
    beginner: "Anfänger",
    smart: "Schlaues Kind",
    teen: "Teenager",
    advanced: "Einfach Fortgeschritten",
    childRange: "4–6 Jahre",
    beginnerRange: "7–9 Jahre",
    smartRange: "10–12 Jahre",
    teenRange: "13–15 Jahre",
    advancedRange: "16+ Jahre",
  },
};

export const languageNames: Record<Language, string> = {
  ar: "العربية",
  en: "English",
  de: "Deutsch",
};

export function isRTL(lang: Language): boolean {
  return lang === "ar";
}
