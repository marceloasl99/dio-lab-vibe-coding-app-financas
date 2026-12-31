import type { FinAI } from '../lib/store';
import type { PrefsApi } from '../lib/prefs';
import type { UserProfile } from '../lib/users';
import { statsFor, totalBalance, goalProgress, formatBRL, generateTips } from '../lib/stats';
import { TransactionList } from './Chat';
import Settings from './Settings';

function StatCard({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <span className="stat-value" style={accent ? { color: accent } : undefined}>{value}</span>
    </div>
  );
}

export default function Sidebar({ finai, prefsApi, user, displayName, onExit }: {
  finai: FinAI;
  prefsApi: PrefsApi;
  user: UserProfile;
  displayName: string;
  onExit: () => void;
}) {
  const { state } = finai;
  const appName = prefsApi.prefs.appName.trim() || 'FinAI';
  const monthStats = statsFor(state.transactions, 'month');
  const balance = totalBalance(state.transactions);
  const maxCat = monthStats.byCategory[0]?.total ?? 1;
  const tips = generateTips(state.transactions, state.goals).slice(0, 3);

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-logo">💰</span>
        <div>
          <h1>{appName}</h1>
          <p>Suas finanças por conversa</p>
        </div>
        <button className="user-chip" onClick={onExit} title="Trocar de perfil">
          <span>{user.avatar}</span>
          <span className="user-chip-name">{displayName}</span>
          <small>trocar</small>
        </button>
      </div>

      <div className="stats-grid">
        <StatCard label="Saldo total" value={formatBRL(balance)} accent={balance >= 0 ? 'var(--accent)' : 'var(--danger)'} />
        <StatCard label="Receitas do mês" value={formatBRL(monthStats.income)} accent="var(--accent)" />
        <StatCard label="Gastos do mês" value={formatBRL(monthStats.expense)} accent="var(--danger)" />
      </div>

      {monthStats.byCategory.length > 0 && (
        <section className="panel">
          <h2>Gastos por categoria <small>(mês)</small></h2>
          {monthStats.byCategory.slice(0, 5).map((c) => (
            <div key={c.category} className="cat-row">
              <span className="cat-name">{c.icon} {c.label}</span>
              <div className="cat-bar">
                <div className="cat-fill" style={{ width: `${(c.total / maxCat) * 100}%` }} />
              </div>
              <span className="cat-value">{formatBRL(c.total)}</span>
            </div>
          ))}
        </section>
      )}

      {state.goals.length > 0 && (
        <section className="panel">
          <h2>Metas 🎯</h2>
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
        <h2>Dicas do agente 💡</h2>
        {tips.map((t, i) => (
          <p key={i} className="tip" dangerouslySetInnerHTML={{ __html: t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }} />
        ))}
      </section>

      <section className="panel">
        <h2>Transações recentes</h2>
        <TransactionList finai={finai} />
      </section>

      <Settings prefsApi={prefsApi} />

      <button className="reset-btn" onClick={() => { if (confirm('Apagar todos os dados do app?')) finai.resetAll(); }}>
        🗑️ Apagar todos os dados
      </button>
    </aside>
  );
}
