import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Locale = "SQ" | "EN";

const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({
  locale: "SQ",
  setLocale: () => undefined,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("SQ");

  useEffect(() => {
    const saved = window.localStorage.getItem("site-language");
    if (saved === "EN" || saved === "SQ") setLocaleState(saved);
  }, []);

  function setLocale(next: Locale) {
    setLocaleState(next);
    window.localStorage.setItem("site-language", next);
  }

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
