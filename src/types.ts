export type Language = "ar" | "en" | "de";

export type AgeGroupId = "child" | "beginner" | "smart" | "teen" | "advanced";

export interface Puzzle {
  id: string;
  type: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface Stage {
  stageNumber: number;
  difficultyGroup: AgeGroupId;
  targetAgeLabel: string;
  puzzles: Puzzle[];
}

export interface Progress {
  selectedLanguage: Language | null;
  ageGroup: AgeGroupId;
  unlockedStage: number;
  bestScores: Record<number, number>;
  stars: Record<number, number>;
}

export type Screen =
  | "language"
  | "home"
  | "age"
  | "stages"
  | "puzzle"
  | "result";
