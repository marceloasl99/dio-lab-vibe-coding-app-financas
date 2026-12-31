import { useMemo, useState } from 'react';
import type { Transaction } from '../types';
import type { Lang } from '../lib/prefs';
import { t } from '../lib/i18n';
import { formatBRL } from '../lib/stats';
import { categoryById } from '../lib/categories';
import type { CategoryId } from '../types';

/* ---------- helpers ---------- */

const MONTHS_PT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function monthKeyOf(iso: string): string {
  return iso.slice(0, 7);
}

function currentMonthKey(): string {
  return new Date().toISOString().slice(0, 7);
}

function monthKeysBetween(start: string, end: string): string[] {
  const out: string[] = [];
  let [y, m] = start.split('-').map(Number);
  const [ey, em] = end.split('-').map(Number);
  while (y < ey || (y === ey && m <= em)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return out;
}

function daysBetween(startISO: string, endISO: string): string[] {
  const out: string[] = [];
  const d = new Date(startISO + 'T12:00:00');
  const end = new Date(endISO + 'T12:00:00');
  while (d <= end) {
    out.push(d.toISOString().slice(0, 10));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

type PeriodId = 'month' | 'prev' | 'm12' | 'm24' | 'custom';

interface Bucket {
  key: string;
  label: string;
  income: number;
  expense: number;
}

function buildBuckets(transactions: Transaction[], period: PeriodId, customFrom: string, customTo: string, lang: Lang): Bucket[] {
  const months = lang === 'en' ? MONTHS_EN : MONTHS_PT;
  const now = new Date();
  const cur = currentMonthKey();
  const [cy, cm] = cur.split('-').map(Number);

  const monthLabel = (key: string) => {
    const [y, m] = key.split('-').map(Number);
    return `${months[m - 1]}/${String(y).slice(2)}`;
  };
  const dayLabel = (iso: string) => iso.split('-').reverse().join('/');

  let keys: string[] = [];

  if (period === 'month' || period === 'prev') {
    const offset = period === 'month' ? 0 : 1;
    const d = new Date(cy, cm - 1 - offset, 1);
    const mk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const first = `${mk}-01`;
    const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const last = `${mk}-${String(lastDay).padStart(2, '0')}`;
    // só até hoje se for o mês atual
    const today = now.toISOString().slice(0, 10);
    keys = daysBetween(first, period === 'month' ? today : last);
    return keys.map((k) => ({
      key: k,
      label: dayLabel(k),
      income: transactions.filter((t) => t.type === 'income' && t.date === k).reduce((a, t) => a + t.amount, 0),
      expense: transactions.filter((t) => t.type === 'expense' && t.date === k).reduce((a, t) => a + t.amount, 0),
    }));
  }

  if (period === 'm12' || period === 'm24') {
    const n = period === 'm12' ? 12 : 24;
    const startD = new Date(cy, cm - 1 - (n - 1), 1);
    keys = monthKeysBetween(
      `${startD.getFullYear()}-${String(startD.getMonth() + 1).padStart(2, '0')}`,
      cur,
    );
  } else {
    // custom
    if (!customFrom || !customTo || customFrom > customTo) return [];
    const spanDays = Math.round((new Date(customTo).getTime() - new Date(customFrom).getTime()) / 86400000);
    if (spanDays <= 62) {
      keys = daysBetween(customFrom, customTo);
      return keys.map((k) => ({
        key: k,
        label: dayLabel(k),
        income: transactions.filter((t) => t.type === 'income' && t.date === k).reduce((a, t) => a + t.amount, 0),
        expense: transactions.filter((t) => t.type === 'expense' && t.date === k).reduce((a, t) => a + t.amount, 0),
      }));
    }
    keys = monthKeysBetween(customFrom.slice(0, 7), customTo.slice(0, 7));
  }

  return keys.map((k) => ({
    key: k,
    label: monthLabel(k),
    income: transactions.filter((t) => t.type === 'income' && monthKeyOf(t.date) === k).reduce((a, t) => a + t.amount, 0),
    expense: transactions.filter((t) => t.type === 'expense' && monthKeyOf(t.date) === k).reduce((a, t) => a + t.amount, 0),
  }));
}

/* ---------- gráfico divergente entradas × saídas por categoria ---------- */

function DivergingChart({ transactions, lang }: { transactions: Transaction[]; lang: Lang }) {
  const [activeCat, setActiveCat] = useState<CategoryId | null>(null);
  const rows = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();
    for (const tx of transactions) {
      const cur = map.get(tx.category) ?? { income: 0, expense: 0 };
      if (tx.type === 'income') cur.income += tx.amount;
      else cur.expense += tx.amount;
      map.set(tx.category, cur);
    }
    return [...map.entries()]
      .map(([id, v]) => ({ id: id as CategoryId, ...v, cat: categoryById(id as CategoryId) }))
      .filter((r) => r.income > 0 || r.expense > 0)
      .sort((a, b) => (b.income + b.expense) - (a.income + a.expense))
      .slice(0, 10);
  }, [transactions]);

  if (rows.length === 0) return <p className="chart-empty">{t(lang, 'semDados')}</p>;

  const max = Math.max(...rows.map((r) => Math.max(r.income, r.expense)), 1);
  const pct = (v: number) => (v / max) * 50; // metade da largura = 50%

  return (
    <div className="diverging">
      <div className="diverging-axis">
        <span className="diverging-tag out">{t(lang, 'saidas')}</span>
        <span className="diverging-center" />
        <span className="diverging-tag in">{t(lang, 'entradas')}</span>
      </div>
      {rows.map((r) => (
        <div
          key={r.id}
          className={`diverging-row ${activeCat === r.id ? 'active' : ''}`}
          onMouseEnter={() => setActiveCat(r.id)}
          onMouseLeave={() => setActiveCat(null)}
        >
          <div className="diverging-bar out" style={{ width: `${pct(r.expense)}%` }} title={`${r.cat.label}: −${formatBRL(r.expense)}`}>
            <span className="diverging-val">{r.expense > 0 ? formatBRL(r.expense) : ''}</span>
          </div>
          <div className="diverging-name">
            <span>{r.cat.icon} {r.cat.label}</span>
          </div>
          <div className="diverging-bar in" style={{ width: `${pct(r.income)}%` }} title={`${r.cat.label}: +${formatBRL(r.income)}`}>
            <span className="diverging-val">{r.income > 0 ? formatBRL(r.income) : ''}</span>
          </div>
        </div>
      ))}
      <CategoryDetail transactions={transactions} category={activeCat} lang={lang} />
    </div>
  );
}

/** Mini-tabela com os lançamentos da categoria em hover. */
function CategoryDetail({ transactions, category, lang }: {
  transactions: Transaction[];
  category: CategoryId | null;
  lang: Lang;
}) {
  if (!category) {
    return <p className="det-hint">{t(lang, 'detHint')}</p>;
  }
  const cat = categoryById(category);
  const items = transactions
    .filter((tx) => tx.category === category)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8);

  return (
    <div className="cat-detail">
      <div className="cat-detail-head">
        <strong>{cat.icon} {cat.label}</strong>
        <span>{items.length} {lang === 'en' ? 'transactions' : 'lançamentos'}</span>
      </div>
      <table className="cat-table">
        <thead>
          <tr>
            <th>{t(lang, 'detData')}</th>
            <th>{t(lang, 'detDesc')}</th>
            <th>{t(lang, 'detValor')}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.date.split('-').reverse().join('/')}</td>
              <td>{tx.description}</td>
              <td className={tx.type === 'income' ? 'val-in' : 'val-out'}>
                {tx.type === 'income' ? '+' : '−'}{formatBRL(tx.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- gráfico de linhas ---------- */

function LineChart({ buckets, lang }: { buckets: Bucket[]; lang: Lang }) {
  const W = 720;
  const H = 220;
  const padL = 56;
  const padR = 12;
  const padT = 14;
  const padB = 30;
  const iw = W - padL - padR;
  const ih = H - padT - padB;

  const max = Math.max(...buckets.map((b) => Math.max(b.income, b.expense)), 1);
  const niceMax = Math.ceil(max / 100) * 100 || 100;

  const x = (i: number) => padL + (buckets.length <= 1 ? iw / 2 : (i / (buckets.length - 1)) * iw);
  const y = (v: number) => padT + ih - (v / niceMax) * ih;

  const line = (key: 'income' | 'expense') =>
    buckets.map((b, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(b[key]).toFixed(1)}`).join(' ');

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => niceMax * f);

  if (buckets.length === 0 || buckets.every((b) => b.income === 0 && b.expense === 0)) {
    return <p className="chart-empty">{t(lang, 'semDados')}</p>;
  }

  return (
    <svg className="line-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      {ticks.map((v, i) => (
        <g key={i}>
          <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} className="grid-line" />
          <text x={padL - 6} y={y(v) + 3} className="axis-label" textAnchor="end">
            {v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : Math.round(v)}
          </text>
        </g>
      ))}
      {buckets.map((b, i) =>
        i % Math.ceil(buckets.length / 12) === 0 ? (
          <text key={b.key} x={x(i)} y={H - 8} className="axis-label" textAnchor="middle">
            {b.label}
          </text>
        ) : null,
      )}
      <path d={line('expense')} className="line-path expense" fill="none" />
      <path d={line('income')} className="line-path income" fill="none" />
      {buckets.map((b, i) => (
        <g key={b.key}>
          {b.income > 0 && <circle cx={x(i)} cy={y(b.income)} r="3" className="dot income" />}
          {b.expense > 0 && <circle cx={x(i)} cy={y(b.expense)} r="3" className="dot expense" />}
          <title>{`${b.label} — ${t(lang, 'entradas')}: ${formatBRL(b.income)} · ${t(lang, 'saidas')}: ${formatBRL(b.expense)}`}</title>
        </g>
      ))}
    </svg>
  );
}

/* ---------- painel ---------- */

const PERIODS: { id: PeriodId; key: string }[] = [
  { id: 'month', key: 'periodoMesAtual' },
  { id: 'prev', key: 'periodoMesAnterior' },
  { id: 'm12', key: 'periodo12m' },
  { id: 'm24', key: 'periodo24m' },
  { id: 'custom', key: 'periodoCustom' },
];

export default function ChartsPanel({ transactions, lang }: { transactions: Transaction[]; lang: Lang }) {
  const [period, setPeriod] = useState<PeriodId>('month');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const buckets = useMemo(
    () => buildBuckets(transactions, period, from, to, lang),
    [transactions, period, from, to, lang],
  );

  return (
    <section className="charts-new">
      <div className="charts-head">
        <h2>{t(lang, 'graficos')}</h2>
        <div className="period-controls">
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
        </div>
      </div>

      <div className="charts-grid-new">
        <div className="chart-card wide">
          <h3>{t(lang, 'entradasSaidas')} <small>· BRL</small></h3>
          <DivergingChart transactions={transactions} lang={lang} />
        </div>
        <div className="chart-card wide">
          <h3>{t(lang, 'fluxoPeriodo')}</h3>
          <LineChart buckets={buckets} lang={lang} />
          <div className="line-legend">
            <span><i className="dot income" /> {t(lang, 'entradas')}</span>
            <span><i className="dot expense" /> {t(lang, 'saidas')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
