import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { en, type Messages } from './en';
import { zh } from './zh';

export type Language = 'en' | 'zh';

const dictionaries: Record<Language, Messages> = { en, zh };
const I18nContext = createContext<{ language: Language; t: Messages }>({ language: 'en', t: en });

export function I18nProvider({ language, children }: { language: Language; children: ReactNode }) {
  const value = useMemo(() => ({ language, t: dictionaries[language] }), [language]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
