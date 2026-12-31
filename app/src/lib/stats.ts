import type { Transaction, Goal } from '../types';
import { categoryById } from './categories';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function todayISO(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function monthKey(dateISO: string): string {
  return dateISO.slice(0, 7); // yyyy-mm
}

export function currentMonthKey(): string {
  return todayISO().slice(0, 7);
}

export function startOfWeekISO(): string {
  const d = new Date();
  const day = d.getDay(); // 0=dom
  const diff = day === 0 ? -6 : 1 - day; // segunda-feira
  d.setDate(d.getDate() + diff);
  return d.toISOString().slice(0, 10);
}

export interface PeriodStats {
  income: number;
  expense: number;
  balance: number;
  count: number;
  byCategory: { category: string; total: number; icon: string; label: string }[];
}

export function statsFor(transactions: Transaction[], period: 'week' | 'month' | 'all'): PeriodStats {
  const now = todayISO();
  const month = currentMonthKey();
  const weekStart = startOfWeekISO();

  const filtered = transactions.filter((t) => {
    if (period === 'all') return true;
    if (period === 'month') return monthKey(t.date) === month;
    return t.date >= weekStart && t.date <= now;
  });

  const income = filtered.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const expense = filtered.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0);

  const catMap = new Map<string, number>();
  for (const t of filtered) {
    if (t.type !== 'expense') continue;
    catMap.set(t.category, (catMap.get(t.category) ?? 0) + t.amount);
  }
  const byCategory = [...catMap.entries()]
    .map(([category, total]) => {
      const c = categoryById(category as Transaction['category']);
      return { category, total, icon: c.icon, label: c.label };
    })
    .sort((a, b) => b.total - a.total);

  return { income, expense, balance: income - expense, count: filtered.length, byCategory };
}

export function statsForRange(transactions: Transaction[], startISO: string, endISO: string): PeriodStats {
  const filtered = transactions.filter((t) => t.date >= startISO && t.date <= endISO);
  const income = filtered.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const expense = filtered.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0);
  const catMap = new Map<string, number>();
  for (const t of filtered) {
    if (t.type !== 'expense') continue;
    catMap.set(t.category, (catMap.get(t.category) ?? 0) + t.amount);
  }
  const byCategory = [...catMap.entries()]
    .map(([category, total]) => {
      const c = categoryById(category as Transaction['category']);
      return { category, total, icon: c.icon, label: c.label };
    })
    .sort((a, b) => b.total - a.total);
  return { income, expense, balance: income - expense, count: filtered.length, byCategory };
}

export function totalBalance(transactions: Transaction[]): number {
  return transactions.reduce((acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount), 0);
}

export interface GoalProgress {
  goal: Goal;
  saved: number;
  percent: number;
  perMonthNeeded: number;
}

export function goalProgress(goal: Goal, transactions: Transaction[]): GoalProgress {
  // Considera como "poupado" as transações de entrada marcadas ou um proxy simples:
  // usamos a meta vs. soma de receitas do mês atual como progresso visual.
  // Para o MVP, o progresso é manual via metas: usamos receitas - despesas do mês como proxy de sobra.
  const month = currentMonthKey();
  const monthTx = transactions.filter((t) => monthKey(t.date) === month);
  const surplus = monthTx.reduce((a, t) => a + (t.type === 'income' ? t.amount : -t.amount), 0);
  const saved = Math.max(0, surplus);
  const percent = Math.min(100, Math.round((saved / goal.target) * 100));
  const perMonthNeeded = goal.target / goal.deadlineMonths;
  return { goal, saved, percent, perMonthNeeded };
}

/** Gera dicas do Agente Financeiro com base nos padrões de gasto. */
export function generateTips(transactions: Transaction[], goals: Goal[]): string[] {
  const tips: string[] = [];
  const month = currentMonthKey();
  const monthTx = transactions.filter((t) => monthKey(t.date) === month && t.type === 'expense');

  if (monthTx.length === 0) {
    tips.push('Ainda não registrei gastos este mês. Que tal me contar o primeiro? É só dizer algo como "gastei 50 no almoço". 😊');
    return tips;
  }

  const totalExpense = monthTx.reduce((a, t) => a + t.amount, 0);
  const catMap = new Map<string, { total: number; count: number }>();
  for (const t of monthTx) {
    const cur = catMap.get(t.category) ?? { total: 0, count: 0 };
    cur.total += t.amount;
    cur.count += 1;
    catMap.set(t.category, cur);
  }
  const top = [...catMap.entries()].sort((a, b) => b[1].total - a[1].total)[0];

  if (top) {
    const c = categoryById(top[0] as Transaction['category']);
    const share = Math.round((top[1].total / totalExpense) * 100);
    if (share >= 30) {
      tips.push(`📊 Seu maior gasto do mês é **${c.label}** (${formatBRL(top[1].total)}, ${share}% do total). Que tal definir um limite semanal para essa categoria?`);
    }
  }

  // Assinaturas
  const subs = monthTx.filter((t) => t.category === 'assinaturas');
  if (subs.length >= 3) {
    const subTotal = subs.reduce((a, t) => a + t.amount, 0);
    tips.push(`🔁 Você tem ${subs.length} assinaturas somando ${formatBRL(subTotal)}/mês. Revise se todas são realmente necessárias — cancelar uma pode render uma economia anual relevante.`);
  }

  // Delivery / alimentação frequente
  const food = catMap.get('alimentacao');
  if (food && food.count >= 10) {
    tips.push(`🍽️ Você registrou ${food.count} gastos com alimentação este mês. Cozinhar em casa algumas vezes por semana pode gerar uma economia significativa!`);
  }

  // Metas
  if (goals.length > 0) {
    const g = goalProgress(goals[0], transactions);
    if (g.percent < 30 && g.perMonthNeeded > 0) {
      tips.push(`🎯 Sua meta "${g.goal.name}" precisa de ~${formatBRL(g.perMonthNeeded)}/mês. Considere reservar esse valor logo após receber o salário.`);
    }
  } else {
    tips.push('🎯 Você ainda não tem metas. Me diga algo como "quero juntar 3000 em 6 meses" que eu te ajudo a planejar!');
  }

  // Regra 50-30-20 educacional
  tips.push('📚 Regra prática: tente separar 50% da renda para necessidades, 30% para desejos e 20% para poupança. Posso te ajudar a acompanhar isso!');

  return tips.slice(0, 4);
}
