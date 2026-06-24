import type { Language } from "../types";
import { translations } from "../i18n/translations";
import LangSwitch from "./LangSwitch";

interface Props {
  lang: Language;
  hasProgress: boolean;
  onStart: () => void;
  onContinue: () => void;
  onChangeLang: (lang: Language) => void;
}

export default function HomeScreen({
  lang,
  hasProgress,
  onStart,
  onContinue,
  onChangeLang,
}: Props) {
  const t = translations[lang];
  return (
    <div className="screen">
      <h1 className="title">🎮 {t.appTitle}</h1>
      <p className="subtitle">{t.appDescription}</p>
      <div className="card lang-grid">
        <button className="btn full" onClick={onStart}>
          ▶ {t.start}
        </button>
        {hasProgress && (
          <button className="btn full secondary" onClick={onContinue}>
            ⏩ {t.continue}
          </button>
        )}
      </div>
      <LangSwitch current={lang} onChange={onChangeLang} />
    </div>
  );
}
