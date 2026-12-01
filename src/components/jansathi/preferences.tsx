import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { copy, type Language } from "@/lib/jansathi";
const Preferences = createContext<{
  language: Language;
  setLanguage: (l: Language) => void;
  large: boolean;
  setLarge: (b: boolean) => void;
  contrast: boolean;
  setContrast: (b: boolean) => void;
} | null>(null);
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [large, setLarge] = useState(false);
  const [contrast, setContrast] = useState(false);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <Preferences.Provider value={{ language, setLanguage, large, setLarge, contrast, setContrast }}>
      <div className={`app-shell${large ? " large-text" : ""}${contrast ? " high-contrast" : ""}`}>
        {children}
      </div>
    </Preferences.Provider>
  );
}
export function usePreferences() {
  const value = useContext(Preferences);
  if (!value) throw new Error("Preferences provider missing");
  return { ...value, t: copy[value.language] };
}
