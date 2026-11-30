'use client';

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';

export type Language = 'en' | 'th';

const storageKey = 'smart-tech-language';
const languageChange = 'smart-tech-language-change';
let temporaryLanguage: Language | undefined;

function readLanguage(): Language {
  if (temporaryLanguage) return temporaryLanguage;
  try {
    return localStorage.getItem(storageKey) === 'th' ? 'th' : 'en';
  } catch {
    return 'en';
  }
}

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) onChange();
  }

  window.addEventListener(languageChange, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(languageChange, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

function setLanguage(language: Language) {
  try {
    localStorage.setItem(storageKey, language);
    temporaryLanguage = undefined;
  } catch {
    temporaryLanguage = language;
  }
  window.dispatchEvent(new Event(languageChange));
}

const LanguageContext = createContext<Language>('en');

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribe, readLanguage, () => 'en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  return { language, setLanguage, t: (en: string, th: string) => language === 'th' ? th : en };
}

export function LanguageText({ en, th }: { en: string; th: string }) {
  return useLanguage().t(en, th);
}
