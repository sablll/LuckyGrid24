import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { LanguageCode, LanguageInfo } from './types';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE, LANGUAGE_MAP, mapBrowserLocaleToSupported } from './languages';
import { TRANSLATIONS } from './translations';

const STORAGE_KEY = 'mil_selected_language';

interface LanguageContextType {
  currentLanguage: LanguageCode;
  currentLanguageInfo: LanguageInfo;
  availableLanguages: LanguageInfo[];
  setLanguage: (code: LanguageCode, isManual?: boolean) => void;
  t: (key: string, defaultText?: string, vars?: Record<string, string | number>) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function detectInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;

  try {
    // 1. URL Query Parameter (e.g. ?lang=hi)
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam && LANGUAGE_MAP.has(langParam as LanguageCode)) {
      return langParam as LanguageCode;
    }

    // 2. Previously Saved User Preference in localStorage
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGE_MAP.has(saved as LanguageCode)) {
      return saved as LanguageCode;
    }

    // 3. Browser Languages Preference
    if (navigator.languages && navigator.languages.length > 0) {
      for (const loc of navigator.languages) {
        const matched = mapBrowserLocaleToSupported(loc);
        if (matched) return matched;
      }
    }
    if (navigator.language) {
      const matched = mapBrowserLocaleToSupported(navigator.language);
      if (matched) return matched;
    }
  } catch (e) {
    // LocalStorage or navigator error fallback
  }

  // 4. Default Fallback
  return DEFAULT_LANGUAGE;
}

export const DEFAULT_LANGUAGE_CONTEXT: LanguageContextType = {
  currentLanguage: DEFAULT_LANGUAGE,
  currentLanguageInfo: LANGUAGE_MAP.get(DEFAULT_LANGUAGE) || {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    script: 'Latin',
    region: 'All India / Pan-India',
    status: 'full'
  },
  availableLanguages: SUPPORTED_LANGUAGES,
  setLanguage: () => {},
  t: (key: string, defaultText?: string, vars?: Record<string, string | number>): string => {
    let text = defaultText !== undefined ? defaultText : key;
    if (vars && Object.keys(vars).length > 0) {
      for (const [varKey, val] of Object.entries(vars)) {
        text = text.replace(new RegExp(`\\{${varKey}\\}`, 'g'), String(val));
      }
    }
    return String(text);
  },
  isRtl: false
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguageState] = useState<LanguageCode>(detectInitialLanguage);

  const setLanguage = useCallback((code: LanguageCode, isManual: boolean = true) => {
    if (!LANGUAGE_MAP.has(code)) return;
    setCurrentLanguageState(code);

    if (isManual && typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch (e) {
        console.warn('Failed to persist language preference in localStorage', e);
      }
    }

    // Update <html lang="..."> attribute dynamically for accessibility and screen readers
    if (typeof document !== 'undefined') {
      try {
        document.documentElement.lang = code;
        document.documentElement.setAttribute('data-lang', code);
      } catch (e) {
        // Safe fallback
      }
    }

    // Notify listeners
    if (typeof window !== 'undefined') {
      try {
        window.dispatchEvent(new CustomEvent('mil_language_changed', { detail: { language: code } }));
      } catch (e) {
        // Safe fallback
      }
    }
  }, []);

  // Sync html lang tag on initial mount
  useEffect(() => {
    if (typeof document !== 'undefined') {
      try {
        document.documentElement.lang = currentLanguage;
        document.documentElement.setAttribute('data-lang', currentLanguage);
      } catch (e) {
        // Safe fallback
      }
    }
  }, [currentLanguage]);

  // Translation function with fallback hierarchy:
  // 1. Selected language dictionary
  // 2. English dictionary
  // 3. defaultText provided
  // 4. key itself
  const t = useCallback(
    (key: string, defaultText?: string, vars?: Record<string, string | number>): string => {
      const activeDict = TRANSLATIONS[currentLanguage] || {};
      const enDict = TRANSLATIONS.en || {};

      let text = activeDict[key];
      if (text === undefined || text === '') {
        text = enDict[key];
      }
      if (text === undefined || text === '') {
        text = defaultText !== undefined ? defaultText : key;
      }

      if (typeof text !== 'string') {
        text = String(text ?? defaultText ?? key);
      }

      // Variable interpolation: replaces {varName} with vars[varName]
      if (vars && Object.keys(vars).length > 0) {
        for (const [varKey, val] of Object.entries(vars)) {
          text = text.replace(new RegExp(`\\{${varKey}\\}`, 'g'), String(val));
        }
      }

      return text;
    },
    [currentLanguage]
  );

  const currentLanguageInfo =
    LANGUAGE_MAP.get(currentLanguage) ||
    LANGUAGE_MAP.get(DEFAULT_LANGUAGE) ||
    DEFAULT_LANGUAGE_CONTEXT.currentLanguageInfo;

  const value: LanguageContextType = {
    currentLanguage,
    currentLanguageInfo,
    availableLanguages: SUPPORTED_LANGUAGES,
    setLanguage,
    t,
    isRtl: false
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  return context || DEFAULT_LANGUAGE_CONTEXT;
}

export function useTranslation(): {
  t: (key: string, defaultText?: string, vars?: Record<string, string | number>) => string;
  language: LanguageCode;
  languageInfo: LanguageInfo;
  setLanguage: (code: LanguageCode, isManual?: boolean) => void;
  availableLanguages: LanguageInfo[];
} {
  const { t, currentLanguage, currentLanguageInfo, setLanguage, availableLanguages } = useLanguage();
  return {
    t,
    language: currentLanguage,
    languageInfo: currentLanguageInfo,
    setLanguage,
    availableLanguages
  };
}
