import { useEffect, useMemo, useState } from "react";
import type { AgeGroupId, Language, Screen } from "./types";
import { isRTL } from "./i18n/translations";
import { generateStage } from "./game/puzzleGenerator";
import {
  loadProgress,
  saveProgress,
  starsForScore,
} from "./game/storage";

import LanguageSelector from "./components/LanguageSelector";
import HomeScreen from "./components/HomeScreen";
import AgeSelector from "./components/AgeSelector";
import StagesScreen from "./components/StagesScreen";
import PuzzleScreen from "./components/PuzzleScreen";
import ResultScreen from "./components/ResultScreen";

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [screen, setScreen] = useState<Screen>(
    progress.selectedLanguage ? "home" : "language"
  );
  const [activeStage, setActiveStage] = useState(1);
  const [lastScore, setLastScore] = useState(0);

  const lang: Language = progress.selectedLanguage ?? "en";

  // Persist on every change.
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Direction & document language follow the selected language.
  useEffect(() => {
    document.documentElement.dir = isRTL(lang) ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const stage = useMemo(
    () => generateStage(activeStage, lang),
    [activeStage, lang]
  );

  const hasProgress =
    progress.unlockedStage > 1 || Object.keys(progress.bestScores).length > 0;

  function setLanguage(l: Language) {
    setProgress((p) => ({ ...p, selectedLanguage: l }));
  }

  function chooseLanguage(l: Language) {
    setLanguage(l);
    setScreen("home");
  }

  function startGame() {
    setScreen("age");
  }

  function chooseAge(group: AgeGroupId) {
    setProgress((p) => ({ ...p, ageGroup: group }));
    setScreen("stages");
  }

  function openStage(n: number) {
    setActiveStage(n);
    setScreen("puzzle");
  }

  function completeStage(score: number) {
    setLastScore(score);
    setProgress((p) => {
      const prevBest = p.bestScores[activeStage] ?? 0;
      const bestScores = {
        ...p.bestScores,
        [activeStage]: Math.max(prevBest, score),
      };
      const stars = {
        ...p.stars,
        [activeStage]: Math.max(
          p.stars[activeStage] ?? 0,
          starsForScore(score)
        ),
      };
      // Unlock the next stage when this one is finished.
      const unlockedStage = Math.max(p.unlockedStage, activeStage + 1);
      return { ...p, bestScores, stars, unlockedStage };
    });
    setScreen("result");
  }

  function retryStage() {
    setActiveStage((n) => n); // same stage
    setScreen("puzzle");
  }

  function nextStage() {
    setActiveStage((n) => n + 1);
    setScreen("puzzle");
  }

  return (
    <div className="app">
      {screen === "language" && (
        <LanguageSelector onSelect={chooseLanguage} />
      )}

      {screen === "home" && (
        <HomeScreen
          lang={lang}
          hasProgress={hasProgress}
          onStart={startGame}
          onContinue={() => setScreen("stages")}
          onChangeLang={setLanguage}
        />
      )}

      {screen === "age" && (
        <AgeSelector
          lang={lang}
          onSelect={chooseAge}
          onBack={() => setScreen("home")}
        />
      )}

      {screen === "stages" && (
        <StagesScreen
          lang={lang}
          progress={progress}
          onSelectStage={openStage}
          onBack={() => setScreen("home")}
        />
      )}

      {screen === "puzzle" && (
        <PuzzleScreen
          lang={lang}
          stage={stage}
          onComplete={completeStage}
          onBack={() => setScreen("stages")}
        />
      )}

      {screen === "result" && (
        <ResultScreen
          lang={lang}
          stageNumber={activeStage}
          score={lastScore}
          total={stage.puzzles.length}
          onRetry={retryStage}
          onNext={nextStage}
          onStages={() => setScreen("stages")}
        />
      )}
    </div>
  );
}
