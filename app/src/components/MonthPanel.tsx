import { useMemo } from 'react';
import type { FinAI } from '../lib/store';
import type { Lang } from '../lib/prefs';
import type { ScheduledItem } from '../types';
import type { DateRange } from '../lib/period';
import { totalBalance, formatBRL, statsForRange } from '../lib/stats';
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

/** Ocorrências programadas dentro do range (a partir de hoje). */
function occurrencesInRange(scheduled: ScheduledItem[], range: DateRange): Occurrence[] {
  const start = range.start > TODAY ? range.start : TODAY;
  if (start > range.end) return [];
  const out: Occurrence[] = [];
  // gera ocorrências para todos os meses que intersectam o range
  let d = new Date(CUR_YEAR, CUR_MONTH - 1, 1);
  const endD = new Date(range.end + 'T12:00:00');
  while (d <= endD) {
    for (const item of scheduled) {
      const date = occurrenceInMonth(item, d.getFullYear(), d.getMonth() + 1);
      if (date >= start && date <= range.end) out.push({ item, date });
    }
    d = new Date(d.getFullYear(), d.getMonth() + 1, 1);
  }
  return out;
}

export default function MonthPanel({ finai, lang, range }: {
  finai: FinAI;
  lang: Lang;
  range: DateRange;
}) {
  const { state } = finai;
  const periodStats = useMemo(
    () => statsForRange(state.transactions, range.start, range.end),
    [state.transactions, range],
  );
  const balance = totalBalance(state.transactions);

  const occurrences = useMemo(
    () => upcomingOccurrences(state.scheduled, 2),
    [state.scheduled],
  );

  const showProjection = range.end >= TODAY;
  const remaining = useMemo(
    () => occurrencesInRange(state.scheduled, range),
    [state.scheduled, range],
  );
  const projIncome = remaining.filter((o) => o.item.type === 'income').reduce((a, o) => a + o.item.amount, 0);
  const projExpense = remaining.filter((o) => o.item.type === 'expense').reduce((a, o) => a + o.item.amount, 0);
  const projected = balance + projIncome - projExpense;

  const shown = occurrences.slice(0, 8);

  return (
    <aside className="month-panel">
      <section className="panel">
        <h2>{t(lang, 'resumoPeriodo')}</h2>
        <div className="month-summary">
          <div className="ms-row in">
            <span>{t(lang, 'entradas')}</span>
            <strong>{formatBRL(periodStats.income)}</strong>
          </div>
          <div className="ms-row out">
            <span>{t(lang, 'saidas')}</span>
            <strong>{formatBRL(periodStats.expense)}</strong>
          </div>
          <div className="ms-row balance">
            <span>{t(lang, 'saldo')}</span>
            <strong style={{ color: periodStats.balance >= 0 ? 'var(--accent)' : 'var(--danger)' }}>
              {formatBRL(periodStats.balance)}
            </strong>
          </div>
        </div>
        {showProjection && (
          <div className="ms-projection">
            <span>{t(lang, 'saldoProjetado')}</span>
            <strong style={{ color: projected >= 0 ? 'var(--accent)' : 'var(--danger)' }}>
              {formatBRL(projected)}
            </strong>
          </div>
        )}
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
