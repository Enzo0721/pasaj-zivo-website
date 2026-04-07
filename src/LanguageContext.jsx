import { createContext, useContext, useState } from "react";
import { tr, en } from "./data/content";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("tr");
  const content = lang === "tr" ? tr : en;
  const toggleLang = () => setLang((l) => (l === "tr" ? "en" : "tr"));

  return (
    <LanguageContext.Provider value={{ lang, content, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
