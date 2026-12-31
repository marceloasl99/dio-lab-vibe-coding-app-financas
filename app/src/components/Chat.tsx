import { useEffect, useRef, useState } from 'react';
import type { FinAI } from '../lib/store';
import { parseIntent } from '../lib/parser';
import { respond, ONBOARDING } from '../lib/brain';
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

export default function Chat({ finai }: { finai: FinAI }) {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const { state, addMessage, completeOnboarding } = finai;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages.length]);

  useEffect(() => {
    if (!state.onboardingDone && state.messages.length === 0) {
      addMessage('agent', ONBOARDING);
      completeOnboarding();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function send() {
    const text = input.trim();
    if (!text) return;
    setInput('');
    addMessage('user', text);
    const intent = parseIntent(text);
    const reply = respond(intent, finai);
    // pequena simulação de "digitando" para mais natural
    setTimeout(() => addMessage('agent', reply), 350);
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
          <button key={s} className="chip" onClick={() => { addMessage('user', s); const intent = parseIntent(s); setTimeout(() => addMessage('agent', respond(intent, finai)), 350); }}>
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
