import { useMemo, useState } from 'react';
import type { FinAI } from '../lib/store';
import type { Lang } from '../lib/prefs';
import { goalProgress, formatBRL, generateTips, statsForRange } from '../lib/stats';
import { t } from '../lib/i18n';
import { PERIODS, rangeForPeriod, type PeriodId } from '../lib/period';
import ChartsPanel from './ChartsPanel';

function StatCard({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <span className="stat-value" style={accent ? { color: accent } : undefined}>{value}</span>
    </div>
  );
}

export default function AnalysisTab({ finai, lang }: { finai: FinAI; lang: Lang }) {
  const { state } = finai;
  const [period, setPeriod] = useState<PeriodId>('month');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const range = useMemo(
    () => rangeForPeriod(period, from, to) ?? rangeForPeriod('month', '', ''),
    [period, from, to],
  )!;

  const pstats = useMemo(
    () => statsForRange(state.transactions, range.start, range.end),
    [state.transactions, range],
  );
  const tips = generateTips(state.transactions, state.goals).slice(0, 3);

  return (
    <div className="tab-scroll">
      <div className="tab-inner wide">
        <div className="period-controls period-top">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              className={`dim-toggle-btn ${period === p.id ? 'active' : ''}`}
              onClick={() => setPeriod(p.id)}
            >
              {t(lang, p.key)}
            </button>
          ))}
          {period === 'custom' && (
            <span className="custom-range">
              <input type="month" value={from} onChange={(e) => setFrom(e.target.value)} aria-label={t(lang, 'de')} />
              <span>→</span>
              <input type="month" value={to} onChange={(e) => setTo(e.target.value)} aria-label={t(lang, 'ate')} />
            </span>
          )}
          <span className="period-range-label">
            {range.start.split('-').reverse().join('/')} → {range.end.split('-').reverse().join('/')}
          </span>
        </div>

        <div className="stats-grid kpi-row">
          <StatCard label={t(lang, 'saldo')} value={formatBRL(pstats.balance)} accent={pstats.balance >= 0 ? 'var(--accent)' : 'var(--danger)'} />
          <StatCard label={t(lang, 'entradas')} value={formatBRL(pstats.income)} accent="#16a34a" />
          <StatCard label={t(lang, 'saidas')} value={formatBRL(pstats.expense)} accent="var(--danger)" />
        </div>

        <ChartsPanel transactions={state.transactions} lang={lang} range={range} />

        <div className="analysis-bottom">
          {state.goals.length > 0 && (
            <section className="panel">
              <h2>{t(lang, 'metas')} 🎯</h2>
              {state.goals.map((g) => {
                const p = goalProgress(g, state.transactions);
                return (
                  <div key={g.id} className="goal">
                    <div className="goal-head">
                      <span>{g.name}</span>
                      <small>{p.percent}%</small>
                    </div>
                    <div className="goal-bar">
                      <div className="goal-fill" style={{ width: `${p.percent}%` }} />
                    </div>
                    <small className="goal-sub">
                      {formatBRL(p.saved)} de {formatBRL(g.target)} · ~{formatBRL(p.perMonthNeeded)}/mês
                    </small>
                  </div>
                );
              })}
            </section>
          )}

          <section className="panel">
            <h2>{t(lang, 'dicasAgente')} 💡</h2>
            {tips.map((tip, i) => (
              <p key={i} className="tip" dangerouslySetInnerHTML={{ __html: tip.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }} />
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
