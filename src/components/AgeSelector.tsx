import type { AgeGroupId, Language } from "../types";
import { translations } from "../i18n/translations";

interface Props {
  lang: Language;
  onSelect: (group: AgeGroupId) => void;
  onBack: () => void;
}

const groups: { id: AgeGroupId; emoji: string; rangeKey: keyof typeof rangeMap }[] =
  [
    { id: "child", emoji: "🧸", rangeKey: "child" },
    { id: "beginner", emoji: "🎈", rangeKey: "beginner" },
    { id: "smart", emoji: "🧠", rangeKey: "smart" },
    { id: "teen", emoji: "🚀", rangeKey: "teen" },
    { id: "advanced", emoji: "🏆", rangeKey: "advanced" },
  ];

const rangeMap = {
  child: "childRange",
  beginner: "beginnerRange",
  smart: "smartRange",
  teen: "teenRange",
  advanced: "advancedRange",
} as const;

export default function AgeSelector({ lang, onSelect, onBack }: Props) {
  const t = translations[lang];
  return (
    <div className="screen">
      <div className="topbar">
        <button className="pill" onClick={onBack}>
          ← {t.back}
        </button>
        <span className="pill">{t.chooseAge}</span>
      </div>
      <div className="card age-grid">
        {groups.map((g) => (
          <button key={g.id} className="btn full" onClick={() => onSelect(g.id)}>
            {g.emoji} {t[g.id]}
            <div className="muted" style={{ color: "#fff" }}>
              {t[rangeMap[g.rangeKey]]}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
