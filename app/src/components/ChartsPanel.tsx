import { useMemo, useRef, useState } from 'react';
import type { Transaction, CategoryId } from '../types';
import type { Lang } from '../lib/prefs';
import type { DateRange } from '../lib/period';
import { isDailyRange } from '../lib/period';
import { t } from '../lib/i18n';
import { formatBRL } from '../lib/stats';
import { categoryById } from '../lib/categories';

/* ---------- helpers ---------- */

const MONTHS_PT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function monthKeyOf(iso: string): string {
  return iso.slice(0, 7);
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

function monthKeysBetween(startKey: string, endKey: string): string[] {
  const out: string[] = [];
  let [y, m] = startKey.split('-').map(Number);
  const [ey, em] = endKey.split('-').map(Number);
  while (y < ey || (y === ey && m <= em)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return out;
}

interface Bucket {
  key: string;
  label: string;
  income: number;
  expense: number;
}

function buildBuckets(transactions: Transaction[], range: DateRange, lang: Lang): Bucket[] {
  const months = lang === 'en' ? MONTHS_EN : MONTHS_PT;
  const monthLabel = (key: string) => {
    const [y, m] = key.split('-').map(Number);
    return `${months[m - 1]}/${String(y).slice(2)}`;
  };
  const dayLabel = (iso: string) => iso.split('-').reverse().join('/');
  const inRange = (date: string) => date >= range.start && date <= range.end;

  if (isDailyRange(range)) {
    return daysBetween(range.start, range.end).map((k) => ({
      key: k,
      label: dayLabel(k),
      income: transactions.filter((t) => t.type === 'income' && t.date === k).reduce((a, t) => a + t.amount, 0),
      expense: transactions.filter((t) => t.type === 'expense' && t.date === k).reduce((a, t) => a + t.amount, 0),
    }));
  }

  return monthKeysBetween(range.start.slice(0, 7), range.end.slice(0, 7)).map((k) => ({
    key: k,
    label: monthLabel(k),
    income: transactions.filter((t) => t.type === 'income' && inRange(t.date) && monthKeyOf(t.date) === k).reduce((a, t) => a + t.amount, 0),
    expense: transactions.filter((t) => t.type === 'expense' && inRange(t.date) && monthKeyOf(t.date) === k).reduce((a, t) => a + t.amount, 0),
  }));
}

/* ---------- tooltip ---------- */

interface TipLine { text: string; cls?: 'in' | 'out' | 'dim' }
interface TipState { x: number; y: number; title: string; lines: TipLine[] }

function ChartTip({ tip }: { tip: TipState | null }) {
  if (!tip) return null;
  return (
    <div className="chart-tip" style={{ left: tip.x, top: tip.y }}>
      <div className="chart-tip-title">{tip.title}</div>
      {tip.lines.map((l, i) => (
        <div key={i} className={`chart-tip-line ${l.cls ?? ''}`}>{l.text}</div>
      ))}
    </div>
  );
}

function txLines(transactions: Transaction[], category: CategoryId): TipLine[] {
  const items = transactions
    .filter((tx) => tx.category === category)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const lines: TipLine[] = items.map((tx) => ({
    text: `${tx.date.split('-').reverse().join('/')} · ${tx.description} · ${tx.type === 'income' ? '+' : '−'}${formatBRL(tx.amount)}`,
    cls: tx.type === 'income' ? 'in' : 'out',
  }));
  if (items.length === 0) lines.push({ text: '—', cls: 'dim' });
  return lines;
}

/* ---------- gráfico divergente entradas × saídas ---------- */

function DivergingChart({ transactions, range, lang, showTip, hideTip }: {
  transactions: Transaction[];
  range: DateRange;
  lang: Lang;
  showTip: (e: React.MouseEvent, tip: Omit<TipState, 'x' | 'y'>) => void;
  hideTip: () => void;
}) {
  const rows = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();
    for (const tx of transactions) {
      if (tx.date < range.start || tx.date > range.end) continue;
      const cur = map.get(tx.category) ?? { income: 0, expense: 0 };
      if (tx.type === 'income') cur.income += tx.amount;
      else cur.expense += tx.amount;
      map.set(tx.category, cur);
    }
    return [...map.entries()]
      .map(([id, v]) => ({ id: id as CategoryId, ...v, cat: categoryById(id as CategoryId) }))
      .filter((r) => r.income > 0 || r.expense > 0)
      .sort((a, b) => (b.income + b.expense) - (a.income + a.expense))
      .slice(0, 12);
  }, [transactions, range]);

  if (rows.length === 0) return <p className="chart-empty">{t(lang, 'semDados')}</p>;

  const max = Math.max(...rows.map((r) => Math.max(r.income, r.expense)), 1);
  const pct = (v: number) => (v / max) * 92; // escala automática → até ~92% da célula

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
          className="diverging-row"
          onMouseMove={(e) => showTip(e, {
            title: `${r.cat.icon} ${r.cat.label}`,
            lines: [
              { text: `${t(lang, 'entradas')}: +${formatBRL(r.income)}`, cls: 'in' },
              { text: `${t(lang, 'saidas')}: −${formatBRL(r.expense)}`, cls: 'out' },
              { text: '──────────', cls: 'dim' },
              ...txLines(transactions, r.id),
            ],
          })}
          onMouseLeave={hideTip}
        >
          <div className="diverging-bar out" style={{ width: `${pct(r.expense)}%` }}>
            <span className="diverging-val">{r.expense > 0 ? formatBRL(r.expense) : ''}</span>
          </div>
          <div className="diverging-name">
            <span>{r.cat.icon} {r.cat.label}</span>
          </div>
          <div className="diverging-bar in" style={{ width: `${pct(r.income)}%` }}>
            <span className="diverging-val">{r.income > 0 ? formatBRL(r.income) : ''}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- gráfico de pizza (categorias de saída) ---------- */

function PieChart({ transactions, range, lang, showTip, hideTip }: {
  transactions: Transaction[];
  range: DateRange;
  lang: Lang;
  showTip: (e: React.MouseEvent, tip: Omit<TipState, 'x' | 'y'>) => void;
  hideTip: () => void;
}) {
  const { slices, grandTotal } = useMemo(() => {
    const map = new Map<string, number>();
    let grand = 0;
    for (const tx of transactions) {
      if (tx.type !== 'expense' || tx.date < range.start || tx.date > range.end) continue;
      map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
      grand += tx.amount;
    }
    const total = [...map.values()].reduce((a, b) => a + b, 0);
    const list = [...map.entries()]
      .map(([id, totalCat]) => ({ id: id as CategoryId, total: totalCat, cat: categoryById(id as CategoryId), pct: total > 0 ? (totalCat / total) * 100 : 0 }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 8);
    return { slices: list, grandTotal: grand };
  }, [transactions, range]);

  if (slices.length === 0) return <p className="chart-empty">{t(lang, 'semDados')}</p>;

  const total = grandTotal;
  const CX = 90, CY = 90, R = 78;
  const PALETTE = ['#820ad1', '#16a34a', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#14b8a6', '#a855f7'];

  // ângulos cumulativos sem mutação
  const starts: number[] = [];
  let acc = -Math.PI / 2;
  for (const s of slices) {
    starts.push(acc);
    acc += (s.pct / 100) * Math.PI * 2;
  }

  const paths = slices.map((s, i) => {
    const a0 = starts[i];
    const a1 = a0 + (s.pct / 100) * Math.PI * 2;
    const x0 = CX + R * Math.cos(a0), y0 = CY + R * Math.sin(a0);
    const x1 = CX + R * Math.cos(a1), y1 = CY + R * Math.sin(a1);
    const large = s.pct > 50 ? 1 : 0;
    const d = `M${CX},${CY} L${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`;
    return { ...s, d, color: PALETTE[i % PALETTE.length] };
  });

  return (
    <div className="pie-wrap">
      <div className="pie-col">
        <svg viewBox="0 0 180 180" className="pie-svg">
          {paths.map((p) => (
            <path
              key={p.id}
              d={p.d}
              fill={p.color}
              className="pie-slice"
              onMouseMove={(e) => showTip(e, {
                title: `${p.cat.icon} ${p.cat.label}`,
                lines: [
                  { text: `${t(lang, 'saidas')}: ${formatBRL(p.total)}`, cls: 'out' },
                  { text: `${p.pct.toFixed(1)}% do total`, cls: 'dim' },
                  { text: '──────────', cls: 'dim' },
                  ...txLines(transactions, p.id),
                ],
              })}
              onMouseLeave={hideTip}
            />
          ))}
        </svg>
        <div className="pie-total-below">
          <span className="pie-total-num">{formatBRL(total)}</span>
          <span className="pie-total-cap">{t(lang, 'saidas')}</span>
        </div>
      </div>
      <div className="pie-legend">
        {paths.map((p) => (
          <div key={p.id} className="pie-lg-row">
            <i style={{ background: p.color }} />
            <span className="pie-lg-name">{p.cat.icon} {p.cat.label}</span>
            <span className="pie-lg-val">{p.pct.toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- gráfico de linhas ---------- */

function LineChart({ buckets, lang, showTip, hideTip }: {
  buckets: Bucket[];
  lang: Lang;
  showTip: (e: React.MouseEvent, tip: Omit<TipState, 'x' | 'y'>) => void;
  hideTip: () => void;
}) {
  const W = 720, H = 230, padL = 56, padR = 12, padT = 14, padB = 30;
  const iw = W - padL - padR;
  const ih = H - padT - padB;

  const max = Math.max(...buckets.map((b) => Math.max(b.income, b.expense)), 1);
  const niceMax = Math.ceil(max / 100) * 100 || 100;
  const x = (i: number) => padL + (buckets.length <= 1 ? iw / 2 : (i / (buckets.length - 1)) * iw);
  const y = (v: number) => padT + ih - (v / niceMax) * ih;
  const line = (key: 'income' | 'expense') =>
    buckets.map((b, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(b[key]).toFixed(1)}`).join(' ');
  const area = (key: 'income' | 'expense') => {
    const base = padT + ih;
    const pts = buckets.map((b, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(b[key]).toFixed(1)}`).join(' ');
    return `${pts} L${x(buckets.length - 1).toFixed(1)},${base} L${x(0).toFixed(1)},${base} Z`;
  };
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => niceMax * f);

  if (buckets.length === 0 || buckets.every((b) => b.income === 0 && b.expense === 0)) {
    return <p className="chart-empty">{t(lang, 'semDados')}</p>;
  }

  function onMove(e: React.MouseEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.max(0, Math.min(buckets.length - 1, Math.round(((px - padL) / iw) * (buckets.length - 1))));
    const b = buckets[idx];
    showTip(e, {
      title: b.label,
      lines: [
        { text: `${t(lang, 'entradas')}: +${formatBRL(b.income)}`, cls: 'in' },
        { text: `${t(lang, 'saidas')}: −${formatBRL(b.expense)}`, cls: 'out' },
        { text: `${t(lang, 'saldo')}: ${formatBRL(b.income - b.expense)}`, cls: 'dim' },
      ],
    });
  }

  return (
    <svg className="line-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
      onMouseMove={onMove} onMouseLeave={hideTip}>
      <defs>
        <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#16a34a" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {ticks.map((v, i) => (
        <g key={i}>
          <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} className="grid-line" />
          <text x={padL - 6} y={y(v) + 3} className="axis-label" textAnchor="end">
            {v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : Math.round(v)}
          </text>
        </g>
      ))}
      {buckets.map((b, i) =>
        i % Math.ceil(buckets.length / 14) === 0 ? (
          <text key={b.key} x={x(i)} y={H - 8} className="axis-label" textAnchor="middle">{b.label}</text>
        ) : null,
      )}
      <path d={area('expense')} fill="url(#gradExpense)" />
      <path d={area('income')} fill="url(#gradIncome)" />
      <path d={line('expense')} className="line-path expense" fill="none" />
      <path d={line('income')} className="line-path income" fill="none" />
      {buckets.map((b, i) => (
        <g key={b.key}>
          {b.income > 0 && <circle cx={x(i)} cy={y(b.income)} r="3" className="dot income" />}
          {b.expense > 0 && <circle cx={x(i)} cy={y(b.expense)} r="3" className="dot expense" />}
        </g>
      ))}
    </svg>
  );
}

/* ---------- painel ---------- */

export default function ChartsPanel({ transactions, lang, range }: {
  transactions: Transaction[];
  lang: Lang;
  range: DateRange;
}) {
  const [tip, setTip] = useState<TipState | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const buckets = useMemo(() => buildBuckets(transactions, range, lang), [transactions, range, lang]);

  function showTip(e: React.MouseEvent, t: Omit<TipState, 'x' | 'y'>) {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTip({ ...t, x: e.clientX - rect.left + 14, y: e.clientY - rect.top + 10 });
  }
  function hideTip() { setTip(null); }

  return (
    <section className="charts-new" ref={wrapRef}>
      <ChartTip tip={tip} />
      <div className="chart-card">
        <h3>{t(lang, 'entradasSaidas')} <small>· BRL</small></h3>
        <DivergingChart transactions={transactions} range={range} lang={lang} showTip={showTip} hideTip={hideTip} />
      </div>
      <div className="charts-grid-new">
        <div className="chart-card">
          <h3>{t(lang, 'fluxoPeriodo')}</h3>
          <LineChart buckets={buckets} lang={lang} showTip={showTip} hideTip={hideTip} />
          <div className="line-legend">
            <span><i className="dot income" /> {t(lang, 'entradas')}</span>
            <span><i className="dot expense" /> {t(lang, 'saidas')}</span>
          </div>
        </div>
        <div className="chart-card">
          <h3>{t(lang, 'porCategoria')}</h3>
          <PieChart transactions={transactions} range={range} lang={lang} showTip={showTip} hideTip={hideTip} />
        </div>
      </div>
    </section>
  );
}
