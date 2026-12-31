/**
 * Períodos de análise — compartilhado entre KPIs e gráficos da aba Análise.
 * "Agora" é congelado no carregamento do módulo (suficiente para a demo).
 */

export type PeriodId = 'month' | 'prev' | 'm12' | 'm24' | 'custom';

export const PERIODS: { id: PeriodId; key: string }[] = [
  { id: 'month', key: 'periodoMesAtual' },
  { id: 'prev', key: 'periodoMesAnterior' },
  { id: 'm12', key: 'periodo12m' },
  { id: 'm24', key: 'periodo24m' },
  { id: 'custom', key: 'periodoCustom' },
];

export interface DateRange {
  start: string; // ISO yyyy-mm-dd
  end: string;
}

const NOW = new Date();
const TODAY = NOW.toISOString().slice(0, 10);

function monthStartOffset(offset: number): string {
  const d = new Date(NOW.getFullYear(), NOW.getMonth() - offset, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
}

function lastDayOfMonth(y: number, m: number): string {
  const d = new Date(y, m, 0);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Converte a seleção de período em um intervalo de datas. Retorna null se custom incompleto. */
export function rangeForPeriod(period: PeriodId, customFrom: string, customTo: string): DateRange | null {
  switch (period) {
    case 'month':
      return { start: monthStartOffset(0), end: TODAY };
    case 'prev': {
      const d = new Date(NOW.getFullYear(), NOW.getMonth() - 1, 1);
      return { start: monthStartOffset(1), end: lastDayOfMonth(d.getFullYear(), d.getMonth() + 1) };
    }
    case 'm12':
      return { start: monthStartOffset(11), end: TODAY };
    case 'm24':
      return { start: monthStartOffset(23), end: TODAY };
    case 'custom': {
      if (!customFrom || !customTo || customFrom > customTo) return null;
      const [ty, tm] = customTo.split('-').map(Number);
      return { start: `${customFrom}-01`, end: lastDayOfMonth(ty, tm) };
    }
  }
}

/** Granularidade do gráfico de linhas: diária para períodos curtos, mensal para longos. */
export function isDailyRange(range: DateRange): boolean {
  const span = Math.round((new Date(range.end).getTime() - new Date(range.start).getTime()) / 86400000);
  return span <= 62;
}
