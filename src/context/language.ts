import { createContext } from "react";
import { ui, type UiText } from "@/data/ui";

export type Language = "en" | "id";

/** Also read by the script in index.html, which sets the language before the first paint. */
export const LANGUAGE_KEY = "language";

export const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: UiText;
}>({ language: "en", setLanguage: () => {}, t: ui.en });
