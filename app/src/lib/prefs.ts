import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark' | 'ocean';
export type Lang = 'pt' | 'en';

export interface Prefs {
  theme: Theme;
  lang: Lang;
}

export const DEFAULT_PREFS: Prefs = {
  theme: 'light',
  lang: 'pt',
};

export const THEMES: { id: Theme; label: string; icon: string }[] = [
  { id: 'light', label: 'Claro', icon: '☀️' },
  { id: 'dark', label: 'Escuro', icon: '🌙' },
  { id: 'ocean', label: 'Oceano', icon: '🌊' },
];

const STORAGE_KEY = 'finai-prefs-v2';

export function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<Prefs>;
    return {
      theme: THEMES.some((t) => t.id === parsed.theme) ? (parsed.theme as Theme) : 'light',
      lang: parsed.lang === 'en' ? 'en' : 'pt',
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function usePrefs() {
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    document.documentElement.dataset.theme = prefs.theme;
    document.documentElement.lang = prefs.lang === 'en' ? 'en' : 'pt-BR';
  }, [prefs]);

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs((p) => ({ ...p, ...patch }));
  }, []);

  const reset = useCallback(() => setPrefs(DEFAULT_PREFS), []);

  return { prefs, update, reset, themes: THEMES };
}

export type PrefsApi = ReturnType<typeof usePrefs>;
