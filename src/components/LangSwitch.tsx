import type { Language } from "../types";
import { languageNames } from "../i18n/translations";

interface Props {
  current: Language;
  onChange: (lang: Language) => void;
}

const order: Language[] = ["ar", "en", "de"];

export default function LangSwitch({ current, onChange }: Props) {
  return (
    <div className="lang-switch">
      {order.map((lang) => (
        <button
          key={lang}
          className={lang === current ? "active" : ""}
          onClick={() => onChange(lang)}
        >
          {languageNames[lang]}
        </button>
      ))}
    </div>
  );
}
