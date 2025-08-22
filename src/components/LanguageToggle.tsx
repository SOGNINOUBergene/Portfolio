import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const [isEnglish, setIsEnglish] = useState(true); // anglais par défaut

  const toggleLanguage = () => {
    if (isEnglish) {
      i18n.changeLanguage("fr");
    } else {
      i18n.changeLanguage("en");
    }
    setIsEnglish(!isEnglish);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-gray-300 hover:scale-110 transition-transform"
      title={isEnglish ? "Switch to French" : "Switch to English"}
    >
      <span className="text-2xl">
        {isEnglish ? "EN" : "🇫🇷"}
      </span>
    </button>
  );
}
