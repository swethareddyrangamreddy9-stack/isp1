import { createContext, useContext, useMemo, useState } from "react";
import { copy } from "../lib/i18n";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  const t = useMemo(() => copy[language], [language]);
  const updateLanguage = (next) => {
    localStorage.setItem("language", next);
    setLanguage(next);
  };
  return <LanguageContext.Provider value={{ language, setLanguage: updateLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
