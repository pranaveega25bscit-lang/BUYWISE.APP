import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('buywise_lang') || 'en');
  useEffect(() => { localStorage.setItem('buywise_lang', lang); document.documentElement.lang = lang; }, [lang]);
  const t = (key) => (translations[lang] && translations[lang][key]) || translations.en[key] || key;
  const pick = (obj) => (obj && (obj[lang] || obj.en)) || '';
  return <LanguageContext.Provider value={{ lang, setLang, t, pick }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
