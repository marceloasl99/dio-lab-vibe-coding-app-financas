import { useCallback, useEffect, useState } from 'react';

export interface Prefs {
  userName: string;
  appName: string;
  accent: string;
}

export const DEFAULT_PREFS: Prefs = {
  userName: '',
  appName: 'FinAI',
  accent: '#820ad1',
};

const STORAGE_KEY = 'finai-prefs-v1';

const PRESET_ACCENTS = ['#820ad1', '#34d399', '#60a5fa', '#f472b6', '#fbbf24', '#a78bfa', '#fb923c', '#f87171', '#22d3ee'];

export function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<Prefs>) };
  } catch {
    return DEFAULT_PREFS;
  }
}

/** Escurece uma cor hex para usar como fundo de balões/acentos suaves. */
export function darken(hex: string, factor = 0.28): string {
  const n = parseInt(hex.replace('#', ''), 16);
  if (Number.isNaN(n)) return '#1f6f52';
  const r = Math.round(((n >> 16) & 255) * factor);
  const g = Math.round(((n >> 8) & 255) * factor);
  const b = Math.round((n & 255) * factor);
  return `rgb(${r}, ${g}, ${b})`;
}

export function usePrefs() {
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    const root = document.documentElement;
    root.style.setProperty('--accent', prefs.accent);
    root.style.setProperty('--accent-dim', darken(prefs.accent));
  }, [prefs]);

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs((p) => ({ ...p, ...patch }));
  }, []);

  const reset = useCallback(() => setPrefs(DEFAULT_PREFS), []);

  return { prefs, update, reset, presetAccents: PRESET_ACCENTS };
}

export type PrefsApi = ReturnType<typeof usePrefs>;
