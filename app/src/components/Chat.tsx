import { useEffect, useRef, useState } from 'react';
import type { FinAI } from '../lib/store';
import type { PrefsApi } from '../lib/prefs';
import { parseIntent } from '../lib/parser';
import { interpretWithLLM } from '../lib/llm';
import { respond } from '../lib/brain';
import { categoryById } from '../lib/categories';
import { formatBRL } from '../lib/stats';

function renderText(text: string) {
  // markdown simples: **bold** e quebras de linha
  return text.split('\n').map((line, i) => (
    <span key={i}>
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={j}>{part.slice(2, -2)}</strong>
        ) : (
          part
        ),
      )}
      {i < text.split('\n').length - 1 && <br />}
    </span>
  ));
}

export default function Chat({ finai, prefsApi, userName }: { finai: FinAI; prefsApi: PrefsApi; userName: string }) {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const { state, addMessage, completeOnboarding } = finai;
  const { prefs } = prefsApi;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages.length]);

  useEffect(() => {
    if (!state.onboardingDone && state.messages.length === 0) {
      const name = userName.trim();
      const app = prefs.appName.trim() || 'FinAI';
      const greeting = `Oi${name ? `, ${name}` : ''}! Eu sou o **${app}**, seu consultor financeiro pessoal. 💰\n\nPode me contar suas finanças do jeito que fala com um amigo:\n\n- 💸 "gastei 45 no almoço"\n- 💵 "recebi 3000 de salário"\n- 🎯 "quero juntar 3000 em 6 meses"\n- 📊 "como foi minha semana?"\n- 💡 "me dá dicas de economia"\n\nVou registrar, classificar e organizar tudo automaticamente. Vamos começar?`;
      addMessage('agent', greeting);
      completeOnboarding();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleText(text: string) {
    addMessage('user', text);
    // Tenta o LLM primeiro (se configurado); cai no parser local como fallback
    const intent = (await interpretWithLLM(text)) ?? parseIntent(text);
    addMessage('agent', respond(intent, finai, userName));
  }

  function send() {
    const text = input.trim();
    if (!text) return;
    setInput('');
    handleText(text);
  }

  const suggestions = [
    'gastei 45 no almoço',
    'recebi 3000 de salário',
    'como foi minha semana?',
    'quero juntar 3000 em 6 meses',
    'me dá dicas de economia',
  ];

  return (
    <div className="chat">
      <div className="chat-messages">
        {state.messages.map((m) => (
          <div key={m.id} className={`msg msg-${m.role}`}>
            <div className="msg-avatar">{m.role === 'agent' ? '🤖' : '🧑'}</div>
            <div className="msg-bubble">{renderText(m.text)}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="chat-suggestions">
        {suggestions.map((s) => (
          <button key={s} className="chip" onClick={() => handleText(s)}>
            {s}
          </button>
        ))}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder='Experimente: "gastei 50 no mercado" ou "como foi minha semana?"'
          autoFocus
        />
        <button onClick={send} aria-label="Enviar">➤</button>
      </div>
    </div>
  );
}

export function TransactionList({ finai }: { finai: FinAI }) {
  const txs = finai.state.transactions.slice(0, 12);
  if (txs.length === 0) return <p className="empty">Nenhuma transação ainda. Comece conversando! 💬</p>;
  return (
    <ul className="tx-list">
      {txs.map((t) => {
        const cat = categoryById(t.category);
        return (
          <li key={t.id} className="tx-item">
            <span className="tx-icon">{cat.icon}</span>
            <span className="tx-desc">
              {t.description}
              <small>{cat.label} · {t.date.split('-').reverse().join('/')}</small>
            </span>
            <span className={`tx-amount ${t.type === 'income' ? 'income' : 'expense'}`}>
              {t.type === 'income' ? '+' : '−'}{formatBRL(t.amount)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
