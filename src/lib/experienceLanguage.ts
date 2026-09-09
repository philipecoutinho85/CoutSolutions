import { useSyncExternalStore } from 'react';
export type Language = 'pt' | 'en';
const event = 'cout:language';
let volatileLanguage: Language | undefined;
export function getLanguage(): Language {
  if (typeof window === 'undefined') return 'pt';
  if (volatileLanguage) return volatileLanguage;
  try { return localStorage.getItem('cout-language') === 'en' ? 'en' : 'pt'; } catch { return 'pt'; }
}
function subscribe(callback: () => void) { window.addEventListener(event, callback); return () => window.removeEventListener(event, callback); }
export function useLanguage() { return useSyncExternalStore(subscribe, getLanguage, () => 'pt' as Language); }
export function setLanguage(language: Language) {
  volatileLanguage = language;
  try { localStorage.setItem('cout-language', language); } catch { /* Session-only language remains available. */ }
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  window.dispatchEvent(new CustomEvent(event));
}
