import { TEST_USERS, clearAllUserData, type UserProfile } from '../lib/users';
import { t } from '../lib/i18n';
import type { Lang } from '../lib/prefs';

interface Props {
  onSelect: (user: UserProfile) => void;
  lang: Lang;
}

export default function UserSelect({ onSelect, lang }: Props) {
  return (
    <div className="user-select">
      <div className="user-select-card">
        <img src={`${import.meta.env.BASE_URL}finai-logo.svg`} alt="FinAI" width="72" height="72" />
        <h1>FinAI</h1>
        <p className="tagline">{t(lang, 'tagline')}</p>

        <div className="disclaimer">
          <strong>⚠️ {t(lang, 'disclaimerTitle')}</strong>
          <p>{t(lang, 'disclaimerBody')}</p>
        </div>

        <p className="pick-label">{t(lang, 'pickWho')}</p>
        <div className="user-grid">
          {TEST_USERS.map((u) => (
            <button key={u.id} className="user-card" onClick={() => onSelect(u)}>
              <span className="user-avatar">{u.avatar}</span>
              <span className="user-name">{u.name}</span>
              <span className="user-tag">{u.tagline}</span>
            </button>
          ))}
        </div>

        <button
          className="reset-btn wipe-all"
          onClick={() => {
            if (confirm(t(lang, 'wipeConfirm'))) {
              clearAllUserData();
              alert(t(lang, 'wipeDone'));
            }
          }}
        >
          🗑️ {t(lang, 'wipeAll')}
        </button>
      </div>
    </div>
  );
}
