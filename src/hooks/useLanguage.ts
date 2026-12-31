import { useContext } from "react";
import { LanguageContext } from "@/context/language";

/** The current language and its interface text (`t`). */
export const useLanguage = () => useContext(LanguageContext);
