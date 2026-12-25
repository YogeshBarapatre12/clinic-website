import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "../translations/index.js";

// A "context" lets many components share one value (the current language)
// without passing it down through every component by hand.
const LanguageContext = createContext(null);

// Wrap the whole app in this provider so every section can read the language.
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en"); // English loads first

  // Keep the page's <html lang="..."> in step with the chosen language.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang]; // the text object for the current language

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Small helper so a component can write: const { lang, setLang, t } = useLanguage();
export function useLanguage() {
  return useContext(LanguageContext);
}
