import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { translations } from './translations';
import { germanPathOf } from './english-paths';

export type Language = 'de' | 'en';

type I18nContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

// Must sit inside the <Router> (src/App.tsx): on the English addresses
// (src/i18n/english-paths.ts) the address decides the language, both when the
// page is pre-rendered at build time and in the browser.
export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [location, navigate] = useLocation();
  const germanPath = germanPathOf(location);
  const onEnglishAddress = germanPath !== undefined;

  // The language of this visit. Starts as German, or as English when the visit
  // starts on an English address.
  const [chosen, setChosen] = useState<Language>(onEnglishAddress ? 'en' : 'de');
  const lang: Language = onEnglishAddress ? 'en' : chosen;

  useEffect(() => {
    // An English address wins over the remembered language and is not stored:
    // only the DE/EN buttons change what is remembered.
    if (onEnglishAddress) return;
    const saved = localStorage.getItem('novadash-lang') as Language;
    if (saved && (saved === 'de' || saved === 'en')) {
      setChosen(saved);
    }
  }, []);

  // Reached an English address through a link inside the site: the rest of the
  // visit stays English, so header and other pages do not flip back.
  useEffect(() => {
    if (onEnglishAddress) setChosen('en');
  }, [onEnglishAddress]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang: Language) => {
    setChosen(newLang);
    localStorage.setItem('novadash-lang', newLang);
    // On an English address, "DE" means the German address of the same page.
    if (newLang === 'de' && germanPath) navigate(germanPath);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let current: any = translations[lang];
    for (const k of keys) {
      if (current[k] === undefined) {
        return key; // fallback
      }
      current = current[k];
    }
    return current as string;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
