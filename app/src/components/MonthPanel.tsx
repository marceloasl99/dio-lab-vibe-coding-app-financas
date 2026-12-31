import { useMemo } from 'react';
import type { FinAI } from '../lib/store';
import type { Lang } from '../lib/prefs';
import type { ScheduledItem } from '../types';
import { statsFor, totalBalance, formatBRL, monthKey } from '../lib/stats';
import { categoryById } from '../lib/categories';
import { t } from '../lib/i18n';

interface Occurrence {
  item: ScheduledItem;
  date: string; // ISO
}

// "Agora" congelado no carregamento do módulo — suficiente para a demo
const NOW = new Date();
const TODAY = NOW.toISOString().slice(0, 10);
const CUR_YEAR = NOW.getFullYear();
const CUR_MONTH = NOW.getMonth() + 1;

function occurrenceInMonth(item: ScheduledItem, y: number, m: number): string {
  const lastDay = new Date(y, m, 0).getDate();
  const d = Math.min(item.dayOfMonth, lastDay);
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function upcomingOccurrences(scheduled: ScheduledItem[], monthsAhead = 2): Occurrence[] {
  const out: Occurrence[] = [];
  for (let back = 0; back < monthsAhead; back++) {
    const d = new Date(CUR_YEAR, CUR_MONTH - 1 + back, 1);
    for (const item of scheduled) {
      const date = occurrenceInMonth(item, d.getFullYear(), d.getMonth() + 1);
      if (date >= TODAY) out.push({ item, date });
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

export default function MonthPanel({ finai, lang }: { finai: FinAI; lang: Lang }) {
  const { state } = finai;
  const monthStats = statsFor(state.transactions, 'month');
  const balance = totalBalance(state.transactions);

  const occurrences = useMemo(
    () => upcomingOccurrences(state.scheduled, 2),
    [state.scheduled],
  );

  // Projeção: saldo atual + programados de receita/despesa que ainda faltam ocorrer neste mês
  const { projIncome, projExpense } = useMemo(() => {
    const remaining = state.scheduled
      .map((item) => ({ item, date: occurrenceInMonth(item, CUR_YEAR, CUR_MONTH) }))
      .filter((o) => monthKey(o.date) === `${CUR_YEAR}-${String(CUR_MONTH).padStart(2, '0')}` && o.date >= TODAY);
    return {
      projIncome: remaining.filter((o) => o.item.type === 'income').reduce((a, o) => a + o.item.amount, 0),
      projExpense: remaining.filter((o) => o.item.type === 'expense').reduce((a, o) => a + o.item.amount, 0),
    };
  }, [state.scheduled]);
  const projected = balance + projIncome - projExpense;

  const shown = occurrences.slice(0, 8);

  return (
    <aside className="month-panel">
      <section className="panel">
        <h2>{t(lang, 'resumoMes')}</h2>
        <div className="month-summary">
          <div className="ms-row in">
            <span>{t(lang, 'entradas')}</span>
            <strong>{formatBRL(monthStats.income)}</strong>
          </div>
          <div className="ms-row out">
            <span>{t(lang, 'saidas')}</span>
            <strong>{formatBRL(monthStats.expense)}</strong>
          </div>
          <div className="ms-row balance">
            <span>{t(lang, 'saldo')}</span>
            <strong style={{ color: monthStats.balance >= 0 ? 'var(--accent)' : 'var(--danger)' }}>
              {formatBRL(monthStats.balance)}
            </strong>
          </div>
        </div>
        <div className="ms-projection">
          <span>{t(lang, 'saldoProjetado')}</span>
          <strong style={{ color: projected >= 0 ? 'var(--accent)' : 'var(--danger)' }}>
            {formatBRL(projected)}
          </strong>
        </div>
      </section>

      <section className="panel">
        <h2>{t(lang, 'programadosFuturos')} 📅</h2>
        {shown.length === 0 ? (
          <p className="empty">{t(lang, 'semProgramados')}</p>
        ) : (
          <ul className="sched-list">
            {shown.map((o) => {
              const cat = categoryById(o.item.category);
              const isEst = o.item.description.includes('estimativa') || o.item.description.includes('provisão');
              return (
                <li key={`${o.item.id}-${o.date}`} className="sched-item">
                  <span className="sched-date">{o.date.split('-').reverse().slice(0, 2).join('/')}{isEst ? ' *' : ''}</span>
                  <span className="sched-desc">
                    {o.item.type === 'income' ? '💵' : cat.icon} {o.item.description}
                  </span>
                  <span className={`sched-amount ${o.item.type}`}>
                    {o.item.type === 'income' ? '+' : '−'}{formatBRL(o.item.amount)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <p className="sched-note">* estimativa/provisão</p>
      </section>
    </aside>
  );
}
