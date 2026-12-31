import { useEffect, useState } from "react";
import { LANGUAGE_KEY, LanguageContext, type Language } from "@/context/language";
import { ui } from "@/data/ui";

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem(LANGUAGE_KEY) === "id" ? "id" : "en"));

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem(LANGUAGE_KEY, language);
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage, t: ui[language] }}>{children}</LanguageContext.Provider>;
};
