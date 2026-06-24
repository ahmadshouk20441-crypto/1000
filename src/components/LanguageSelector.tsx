import type { Language } from "../types";
import { languageNames } from "../i18n/translations";

interface Props {
  onSelect: (lang: Language) => void;
}

const order: Language[] = ["ar", "en", "de"];

export default function LanguageSelector({ onSelect }: Props) {
  return (
    <div className="screen">
      <h1 className="title">🎮 Age Games</h1>
      <p className="subtitle">العربية · English · Deutsch</p>
      <div className="card lang-grid">
        {order.map((lang) => (
          <button key={lang} className="btn full" onClick={() => onSelect(lang)}>
            {languageNames[lang]}
          </button>
        ))}
      </div>
    </div>
  );
}
