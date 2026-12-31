import type { FinAI } from '../lib/store';
import type { PrefsApi } from '../lib/prefs';
import type { UserProfile } from '../lib/users';
import { totalBalance, formatBRL } from '../lib/stats';
import { TransactionList } from './Chat';
import { t } from '../lib/i18n';

export default function ProfileTab({ finai, user, prefsApi, onExit }: {
  finai: FinAI;
  user: UserProfile;
  prefsApi: PrefsApi;
  onExit: () => void;
}) {
  const { state, resetAll } = finai;
  const lang = prefsApi.prefs.lang;
  const balance = totalBalance(state.transactions);
  const firstActivity = state.messages[0]?.timestamp ?? state.transactions[0]?.createdAt;
  const memberSince = firstActivity ? new Date(firstActivity).toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR') : '—';

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finai-${user.id}-dados.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="tab-scroll">
      <div className="tab-inner profile-layout">
        <section className="panel profile-card">
          <div className="profile-head">
            <span className="profile-avatar">{user.avatar}</span>
            <div>
              <h2>{user.name}</h2>
              <p className="profile-tag">{user.tagline}</p>
            </div>
          </div>
          <div className="profile-meta">
            <div><span>{t(lang, 'perfilFicticio')}</span><strong>{user.id}@finai.demo</strong></div>
            <div><span>{t(lang, 'membroDesde')}</span><strong>{memberSince}</strong></div>
            <div><span>{t(lang, 'saldoTotal')}</span><strong>{formatBRL(balance)}</strong></div>
            <div><span>Transações</span><strong>{state.transactions.length}</strong></div>
          </div>
          <p className="profile-consent">{t(lang, 'consentimento')}</p>
          <div className="profile-actions">
            <button className="chip" onClick={exportJson}>⬇ {t(lang, 'exportarJson')}</button>
            <button className="chip" onClick={onExit}>🔀 {t(lang, 'trocarPerfil')}</button>
            <button className="reset-btn" onClick={() => { if (confirm(t(lang, 'apagarConfirm'))) resetAll(); }}>
              🗑️ {t(lang, 'apagarDados')}
            </button>
          </div>
        </section>

        <section className="panel">
          <h2>{t(lang, 'transacoesRecentes')}</h2>
          <TransactionList finai={finai} lang={lang} />
        </section>
      </div>
    </div>
  );
}
