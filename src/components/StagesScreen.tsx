import type { Language, Progress } from "../types";
import { translations } from "../i18n/translations";
import { TOTAL_STAGES } from "../game/puzzleGenerator";

interface Props {
  lang: Language;
  progress: Progress;
  onSelectStage: (stage: number) => void;
  onBack: () => void;
}

export default function StagesScreen({
  lang,
  progress,
  onSelectStage,
  onBack,
}: Props) {
  const t = translations[lang];
  const stages = Array.from({ length: TOTAL_STAGES }, (_, i) => i + 1);

  return (
    <div className="screen">
      <div className="topbar">
        <button className="pill" onClick={onBack}>
          ← {t.back}
        </button>
        <span className="pill">
          {t.stage} 1–{TOTAL_STAGES}
        </span>
      </div>
      <div className="card">
        <div className="stages-grid">
          {stages.map((n) => {
            const unlocked = n <= progress.unlockedStage;
            const stars = progress.stars[n] ?? 0;
            return (
              <button
                key={n}
                className={`stage-cell ${unlocked ? "" : "locked"}`}
                disabled={!unlocked}
                onClick={() => unlocked && onSelectStage(n)}
              >
                {unlocked ? n : "🔒"}
                {unlocked && stars > 0 && (
                  <span className="ministars">{"⭐".repeat(stars)}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
