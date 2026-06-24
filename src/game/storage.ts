import type { Progress } from "../types";

const KEY = "age-games-progress";

const defaultProgress: Progress = {
  selectedLanguage: null,
  ageGroup: "child",
  unlockedStage: 1,
  bestScores: {},
  stars: {},
};

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...defaultProgress };
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* ignore quota / private mode errors */
  }
}

export function starsForScore(score: number): number {
  if (score >= 10) return 3;
  if (score >= 7) return 2;
  if (score >= 4) return 1;
  return 0;
}
