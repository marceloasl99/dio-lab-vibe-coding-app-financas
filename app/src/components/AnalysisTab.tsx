import type { FinAI } from '../lib/store';
import type { Lang } from '../lib/prefs';
import { statsFor, totalBalance, goalProgress, formatBRL, generateTips } from '../lib/stats';
import { t } from '../lib/i18n';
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
  const monthStats = statsFor(state.transactions, 'month');
  const balance = totalBalance(state.transactions);
  const tips = generateTips(state.transactions, state.goals).slice(0, 3);

  return (
    <div className="tab-scroll">
      <div className="tab-inner">
        <div className="stats-grid kpi-row">
          <StatCard label={t(lang, 'saldoTotal')} value={formatBRL(balance)} accent={balance >= 0 ? 'var(--accent)' : 'var(--danger)'} />
          <StatCard label={t(lang, 'receitasMes')} value={formatBRL(monthStats.income)} accent="var(--accent)" />
          <StatCard label={t(lang, 'gastosMes')} value={formatBRL(monthStats.expense)} accent="var(--danger)" />
        </div>

        <ChartsPanel transactions={state.transactions} lang={lang} />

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
