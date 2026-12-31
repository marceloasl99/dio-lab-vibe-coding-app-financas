import { useMemo, useState } from 'react';
import type { Transaction } from '../types';
import type { Lang } from '../lib/prefs';
import { t } from '../lib/i18n';
import { formatBRL } from '../lib/stats';
import { categoryById } from '../lib/categories';

const PALETTE = ['#820ad1', '#0ea5e9', '#f59e0b', '#10b981', '#f43f5e', '#8b5cf6', '#14b8a6', '#f97316', '#64748b'];

interface MonthPoint { key: string; label: string; expense: number; income: number; balance: number }

function last6Months(lang: Lang): MonthPoint[] {
  const out: MonthPoint[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', { month: 'short' }).replace('.', '');
    out.push({ key, label, expense: 0, income: 0, balance: 0 });
  }
  return out;
}

function computeMonths(transactions: Transaction[], lang: Lang): MonthPoint[] {
  const months = last6Months(lang);
  const map = new Map(months.map((m) => [m.key, m]));
  for (const tx of transactions) {
    const m = map.get(tx.date.slice(0, 7));
    if (!m) continue;
    if (tx.type === 'expense') m.expense += tx.amount;
    else m.income += tx.amount;
  }
  let acc = 0;
  // saldo acumulado = soma de tudo até cada mês (aproximação: usa só os 6 meses visíveis + assume 0 antes)
  for (const m of months) {
    acc += m.income - m.expense;
    m.balance = acc;
  }
  return months;
}

function CatSlice({ color, pct, active, onHover }: {
  color: string; pct: number; active: boolean; onHover: (v: boolean) => void;
}) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = -pct * c;
  return (
    <g
      className={`donut-seg ${active ? '' : 'dim'}`}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <circle
        cx="70" cy="70" r={r} fill="none"
        stroke={color} strokeWidth={active ? 22 : 18}
        strokeDasharray={`${Math.max(pct * c - 3, 0.5)} ${c}`}
        strokeDashoffset={offset}
        transform="rotate(-90 70 70)"
        style={{ transition: 'stroke-dasharray 0.3s, stroke-width 0.15s' }}
      />
    </g>
  );
}

export default function ChartsPanel({ transactions, lang }: { transactions: Transaction[]; lang: Lang }) {
  const [dim3d, setDim3d] = useState(false);
  const [hoverBar, setHoverBar] = useState<number | null>(null);
  const [hoverSeg, setHoverSeg] = useState<number | null>(null);

  const months = useMemo(() => computeMonths(transactions, lang), [transactions, lang]);
  const maxExpense = Math.max(...months.map((m) => m.expense), 1);

  // categorias do mês atual
  const now = new Date();
  const curKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const catTotals = useMemo(() => {
    const map = new Map<string, number>();
    for (const tx of transactions) {
      if (tx.type !== 'expense' || tx.date.slice(0, 7) !== curKey) continue;
      map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
    }
    return [...map.entries()]
      .map(([id, total]) => ({ id, total, cat: categoryById(id as Transaction['category']) }))
      .sort((a, b) => b.total - a.total);
  }, [transactions, curKey]);

  const catSum = catTotals.reduce((a, c) => a + c.total, 0) || 1;

  // saldo acumulado (linha)
  const balMin = Math.min(...months.map((m) => m.balance), 0);
  const balMax = Math.max(...months.map((m) => m.balance), 1);
  const balRange = balMax - balMin || 1;
  const linePoints = months.map((m, i) => {
    const x = (i / (months.length - 1)) * 100;
    const y = 140 - ((m.balance - balMin) / balRange) * 120 - 10;
    return `${x},${y}`;
  }).join(' ');

  const hasData = transactions.length > 0;

  return (
    <section className="charts-panel">
      <div className="charts-head">
        <h2>📊 {t(lang, 'graficos')}</h2>
        <div className="dim-toggle">
          <button className={!dim3d ? 'active' : ''} onClick={() => setDim3d(false)}>{t(lang, 'modo2d')}</button>
          <button className={dim3d ? 'active' : ''} onClick={() => setDim3d(true)}>{t(lang, 'modo3d')}</button>
        </div>
      </div>

      {!hasData ? (
        <p className="chart-empty">{t(lang, 'semDados')}</p>
      ) : (
        <div className="charts-grid">
          {/* Gastos por mês — barras 2D/3D */}
          <div className="chart-card">
            <h3>💸 {t(lang, 'gastosPorMes')}</h3>
            {!dim3d ? (
              <div style={{ display: 'flex', gap: 6, height: 150, alignItems: 'flex-end' }}>
                {months.map((m, i) => (
                  <div key={m.key} className="bar-col" onMouseEnter={() => setHoverBar(i)} onMouseLeave={() => setHoverBar(null)}>
                    <span className="bar-value">{hoverBar === i ? formatBRL(m.expense) : ''}</span>
                    <div className="bar-2d" style={{ height: `${(m.expense / maxExpense) * 120}px` }} />
                    <span className="bar-label">{m.label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bars-3d-wrap">
                {months.map((m, i) => (
                  <div key={m.key} className="bar-3d-col" onMouseEnter={() => setHoverBar(i)} onMouseLeave={() => setHoverBar(null)}>
                    <span className="bar-3d-label">{hoverBar === i ? formatBRL(m.expense) : ''}</span>
                    <div className="bar-3d" style={{ height: `${Math.max((m.expense / maxExpense) * 110, 3)}px` }}>
                      <div className="face-front" />
                      <div className="face-top" />
                      <div className="face-side" />
                    </div>
                    <span className="bar-3d-label">{m.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Categorias — donut */}
          <div className="chart-card">
            <h3>🏷️ {t(lang, 'porCategoria')}</h3>
            {catTotals.length === 0 ? (
              <p className="chart-empty">{t(lang, 'semDados')}</p>
            ) : (
              <div className="donut-wrap">
                <svg viewBox="0 0 140 140" width="140" height="140" className="chart-svg" style={{ height: 140 }}>
                  {(() => {
                    return catTotals.map((c, i) => {
                      const pct = c.total / catSum;
                      const seg = (
                        <CatSlice
                          key={c.id}
                          color={PALETTE[i % PALETTE.length]}
                          pct={pct}
                          active={hoverSeg === null || hoverSeg === i}
                          onHover={(v) => setHoverSeg(v ? i : null)}
                        />
                      );
                      return seg;
                    });
                  })()}
                  <text x="70" y="66" textAnchor="middle" className="donut-total">
                    {formatBRL(catSum === 1 ? 0 : catTotals.reduce((a, c) => a + c.total, 0))}
                  </text>
                  <text x="70" y="84" textAnchor="middle" className="donut-center">{t(lang, 'total')}</text>
                </svg>
                <div className="donut-legend">
                  {catTotals.slice(0, 5).map((c, i) => (
                    <div className="lg-row" key={c.id}>
                      <span className="dot" style={{ background: PALETTE[i % PALETTE.length] }} />
                      <span className="lg-name">{c.cat.icon} {c.cat.label}</span>
                      <span className="lg-val">{Math.round((c.total / catSum) * 100)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Saldo acumulado — linha */}
          <div className="chart-card">
            <h3>📈 {t(lang, 'saldoAcumulado')}</h3>
            <svg viewBox="0 0 100 150" preserveAspectRatio="none" className="line-svg">
              <defs>
                <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35" />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <polygon points={`0,150 ${linePoints} 100,150`} fill="url(#balGrad)" />
              <polyline points={linePoints} fill="none" stroke="var(--accent)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              {months.map((m, i) => {
                const x = (i / (months.length - 1)) * 100;
                const y = 140 - ((m.balance - balMin) / balRange) * 120 - 10;
                return <circle key={m.key} cx={x} cy={y} r="2.5" fill="var(--accent)" />;
              })}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-dim)' }}>
              {months.map((m) => <span key={m.key}>{m.label}</span>)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
