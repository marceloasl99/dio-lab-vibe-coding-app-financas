import { TEST_USERS, clearAllUserData, type UserProfile } from '../lib/users';

interface Props {
  onSelect: (user: UserProfile) => void;
}

export default function UserSelect({ onSelect }: Props) {
  return (
    <div className="user-select">
      <div className="user-select-card">
        <img src={`${import.meta.env.BASE_URL}finai-logo.svg`} alt="FinAI" width="72" height="72" />
        <h1>FinAI</h1>
        <p className="tagline">Suas finanças por conversa</p>

        <div className="disclaimer">
          <strong>⚠️ Projeto educacional</strong>
          <p>
            Demonstração do desafio DIO de Vibe Coding. <strong>Não há login nem senha</strong>:
            escolha um dos <strong>6 perfis fictícios</strong> abaixo. Cada perfil guarda seus
            próprios dados <strong>somente neste navegador</strong> (localStorage) — nada é
            enviado para servidores do app.
          </p>
        </div>

        <p className="pick-label">Quem vai usar hoje?</p>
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
            if (confirm('Apagar os dados de TODOS os perfis neste navegador?')) {
              clearAllUserData();
              alert('Dados apagados. Recarregue a página.');
            }
          }}
        >
          🗑️ Apagar dados de todos os perfis
        </button>
      </div>
    </div>
  );
}
