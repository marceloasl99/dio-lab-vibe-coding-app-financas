import { useEffect, useState } from 'react';
import type { PrefsApi, Lang } from '../lib/prefs';
import { t } from '../lib/i18n';
import { PERIODS, type PeriodId } from '../lib/period';

export type TabId = 'assistant' | 'analysis' | 'help' | 'profile';

export interface PeriodApi {
  period: PeriodId;
  setPeriod: (p: PeriodId) => void;
  from: string;
  setFrom: (v: string) => void;
  to: string;
  setTo: (v: string) => void;
}

const TABS: { id: TabId; icon: string; key: string }[] = [
  { id: 'assistant', icon: '💬', key: 'tabAssistant' },
  { id: 'analysis', icon: '📊', key: 'tabAnalysis' },
  { id: 'help', icon: '❓', key: 'tabHelp' },
  { id: 'profile', icon: '👤', key: 'tabProfile' },
];

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function TopBar({ prefsApi, tab, onTab, userChip, periodApi }: {
  prefsApi: PrefsApi;
  tab?: TabId;
  onTab?: (tab: TabId) => void;
  userChip?: React.ReactNode;
  periodApi?: PeriodApi;
}) {
  const { prefs, update, themes } = prefsApi;
  const now = useClock();
  const lang: Lang = prefs.lang;

  const dateStr = now.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
    weekday: 'short', day: '2-digit', month: 'short',
  });
  const timeStr = now.toLocaleTimeString(lang === 'en' ? 'en-US' : 'pt-BR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <img src={`${import.meta.env.BASE_URL}finai-logo.svg`} alt="FinAI" />
        <span>FinAI</span>
      </div>

      {onTab && (
        <nav className="topbar-tabs">
          {TABS.map((tb) => (
            <button
              key={tb.id}
              className={`topbar-tab ${tab === tb.id ? 'active' : ''}`}
              onClick={() => onTab(tb.id)}
            >
              {tb.icon} {t(lang, tb.key)}
            </button>
          ))}
        </nav>
      )}

      <div className="topbar-right">
        {periodApi && (
          <span className="topbar-period">
            <select
              className="topbar-select"
              value={periodApi.period}
              onChange={(e) => periodApi.setPeriod(e.target.value as PeriodId)}
              aria-label="Período / Period"
            >
              {PERIODS.map((p) => (
                <option key={p.id} value={p.id}>{t(lang, p.key)}</option>
              ))}
            </select>
            {periodApi.period === 'custom' && (
              <span className="topbar-custom">
                <input type="month" value={periodApi.from} onChange={(e) => periodApi.setFrom(e.target.value)} aria-label={t(lang, 'de')} />
                <span>→</span>
                <input type="month" value={periodApi.to} onChange={(e) => periodApi.setTo(e.target.value)} aria-label={t(lang, 'ate')} />
              </span>
            )}
          </span>
        )}
        {userChip}
        <span className="topbar-clock">{dateStr} · {timeStr}</span>
        <select
          className="topbar-select"
          value={prefs.lang}
          onChange={(e) => update({ lang: e.target.value as Lang })}
          aria-label="Idioma / Language"
        >
          <option value="pt">🇧🇷 PT-BR</option>
          <option value="en">🇺🇸 EN</option>
        </select>
        <select
          className="topbar-select"
          value={prefs.theme}
          onChange={(e) => update({ theme: e.target.value as typeof prefs.theme })}
          aria-label="Tema / Theme"
        >
          {themes.map((th) => (
            <option key={th.id} value={th.id}>{th.icon} {th.label}</option>
          ))}
        </select>
      </div>
    </header>
  );
}
