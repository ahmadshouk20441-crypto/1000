import type { Language } from "../types";
import { translations } from "../i18n/translations";
import { starsForScore } from "../game/storage";
import { TOTAL_STAGES } from "../game/puzzleGenerator";

interface Props {
  lang: Language;
  stageNumber: number;
  score: number;
  total: number;
  onRetry: () => void;
  onNext: () => void;
  onStages: () => void;
}

export default function ResultScreen({
  lang,
  stageNumber,
  score,
  total,
  onRetry,
  onNext,
  onStages,
}: Props) {
  const t = translations[lang];
  const stars = starsForScore(score);
  const hasNext = stageNumber < TOTAL_STAGES;

  return (
    <div className="screen">
      <h1 className="title">{t.stageResult}</h1>
      <div className="card">
        <div className="stars-big">
          {"⭐".repeat(stars)}
          {"☆".repeat(3 - stars)}
        </div>
        <div className="result-score">
          {score}/{total}
        </div>
        <p className="muted">
          {t.stage} {stageNumber} · {t.score}: {score}
        </p>
        <div className="lang-grid">
          <button className="btn full" onClick={onRetry}>
            🔁 {t.retry}
          </button>
          {hasNext && (
            <button className="btn full secondary" onClick={onNext}>
              ▶ {t.nextStage}
            </button>
          )}
          <button className="btn full secondary" onClick={onStages}>
            🗺️ {t.stage}
          </button>
        </div>
      </div>
    </div>
  );
}
