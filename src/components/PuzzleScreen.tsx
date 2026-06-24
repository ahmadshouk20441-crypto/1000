import { useEffect, useState } from "react";
import type { Language, Stage } from "../types";
import { translations } from "../i18n/translations";

interface Props {
  lang: Language;
  stage: Stage;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export default function PuzzleScreen({ lang, stage, onComplete, onBack }: Props) {
  const t = translations[lang];
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  // Reset when the stage changes (e.g. retry / next stage).
  useEffect(() => {
    setIndex(0);
    setSelected(null);
    setScore(0);
  }, [stage]);

  const puzzle = stage.puzzles[index];
  const answered = selected !== null;
  const isCorrect = answered && selected === puzzle.correctIndex;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    if (i === puzzle.correctIndex) setScore((s) => s + 1);
  }

  function next() {
    const finalScore = score;
    if (index + 1 >= stage.puzzles.length) {
      onComplete(finalScore);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  }

  const progressPct = ((index + (answered ? 1 : 0)) / stage.puzzles.length) * 100;

  return (
    <div className="screen">
      <div className="topbar">
        <button className="pill" onClick={onBack}>
          ← {t.back}
        </button>
        <span className="pill">
          {t.stage} {stage.stageNumber}
        </span>
        <span className="pill">
          {t.puzzle} {index + 1} {t.of} {stage.puzzles.length}
        </span>
      </div>

      <div className="progressbar">
        <div style={{ width: `${progressPct}%` }} />
      </div>

      <div className="card">
        <div className="question">{puzzle.question}</div>
        <div className="option-grid">
          {puzzle.options.map((opt, i) => {
            let cls = "option";
            if (answered) {
              if (i === puzzle.correctIndex) cls += " correct";
              else if (i === selected) cls += " wrong";
            }
            return (
              <button
                key={i}
                className={cls}
                disabled={answered}
                onClick={() => choose(i)}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {answered && (
        <div className={`feedback ${isCorrect ? "ok" : "no"}`}>
          {isCorrect ? t.correct : t.wrong}
        </div>
      )}

      <button className="btn full" disabled={!answered} onClick={next}>
        {index + 1 >= stage.puzzles.length ? "🏁 " + t.stageResult : t.next + " →"}
      </button>
    </div>
  );
}
