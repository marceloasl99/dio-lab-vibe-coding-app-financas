import type { FinAIState, Transaction, Goal, ScheduledItem, CategoryId } from '../types';
import { uid } from './store';

/**
 * Dados fictícios de demonstração — gerados de forma determinística por perfil.
 * Só são aplicados quando o perfil ainda não tem nenhum estado salvo.
 */

// PRNG determinístico (mulberry32)
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function isoDate(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

interface SeedProfile {
  salary: number;
  freelance?: number;
  dividendo?: number;
  rent: number;
  condominio?: number;
  energia: number;
  agua: number;
  internet: number;
  telefone: number;
  saudePlano?: number;
  escola?: number;
  mercadoMensal: number;
  transporteMensal: number;
  lazerBudget: number;
  comprasBudget: number;
  extraIncome?: { desc: string; amount: number; months: number[] }[];
}

const PROFILES: Record<string, SeedProfile> = {
  ana: {
    salary: 3800, freelance: 900, dividendo: 120, rent: 1100, condominio: 380, energia: 160,
    agua: 70, internet: 110, telefone: 45, saudePlano: 320, escola: 450,
    mercadoMensal: 950, transporteMensal: 280, lazerBudget: 350, comprasBudget: 300,
    extraIncome: [{ desc: 'venda de produtos', amount: 250, months: [1, 3, 5] }],
  },
  bruno: {
    salary: 2400, rent: 750, energia: 120, agua: 55, internet: 90,
    telefone: 40, saudePlano: 180, mercadoMensal: 600, transporteMensal: 180,
    lazerBudget: 200, comprasBudget: 200,
  },
  carla: {
    salary: 5200, freelance: 1400, dividendo: 260, rent: 1600, condominio: 450, energia: 210,
    agua: 85, internet: 130, telefone: 55, saudePlano: 420, escola: 780,
    mercadoMensal: 1200, transporteMensal: 350, lazerBudget: 500, comprasBudget: 450,
    extraIncome: [{ desc: 'freela design', amount: 600, months: [0, 2, 4] }],
  },
  diego: {
    salary: 3100, rent: 950, energia: 140, agua: 60, internet: 100,
    telefone: 42, saudePlano: 260, mercadoMensal: 780, transporteMensal: 220,
    lazerBudget: 280, comprasBudget: 260,
    extraIncome: [{ desc: 'venda de carro antigo', amount: 900, months: [4] }],
  },
  elisa: {
    salary: 2900, freelance: 700, dividendo: 60, rent: 850, energia: 130, agua: 50,
    internet: 95, telefone: 38, saudePlano: 210, mercadoMensal: 700,
    transporteMensal: 200, lazerBudget: 400, comprasBudget: 350,
    extraIncome: [{ desc: 'freela tradução', amount: 350, months: [1, 3] }],
  },
  felipe: {
    salary: 2600, rent: 800, energia: 125, agua: 58, internet: 99,
    telefone: 40, saudePlano: 200, mercadoMensal: 650, transporteMensal: 190,
    lazerBudget: 180, comprasBudget: 180,
  },
};

const VARIABLE_EXPENSES: { desc: string; cat: CategoryId; min: number; max: number; count: [number, number] }[] = [
  { desc: 'mercado da semana', cat: 'alimentacao', min: 80, max: 220, count: [2, 4] },
  { desc: 'almoço fora', cat: 'alimentacao', min: 25, max: 70, count: [3, 6] },
  { desc: 'jantar delivery', cat: 'alimentacao', min: 35, max: 90, count: [1, 3] },
  { desc: 'café e padaria', cat: 'alimentacao', min: 8, max: 25, count: [2, 5] },
  { desc: 'uber', cat: 'transporte', min: 12, max: 45, count: [2, 5] },
  { desc: 'app de transporte', cat: 'transporte', min: 15, max: 50, count: [1, 4] },
  { desc: 'combustível', cat: 'transporte', min: 150, max: 280, count: [1, 2] },
  { desc: 'cinema', cat: 'lazer', min: 30, max: 80, count: [0, 2] },
  { desc: 'bar com amigos', cat: 'lazer', min: 60, max: 160, count: [0, 2] },
  { desc: 'streaming extra', cat: 'assinaturas', min: 20, max: 55, count: [0, 1] },
  { desc: 'farmácia', cat: 'saude', min: 30, max: 120, count: [0, 2] },
  { desc: 'consulta médica', cat: 'saude', min: 150, max: 350, count: [0, 1] },
  { desc: 'compra online', cat: 'compras', min: 50, max: 300, count: [0, 3] },
  { desc: 'presente', cat: 'compras', min: 40, max: 150, count: [0, 1] },
  { desc: 'curso online', cat: 'educacao', min: 40, max: 200, count: [0, 1] },
];

const FIXED_EXPENSES: { desc: string; cat: CategoryId; day: number }[] = [
  { desc: 'aluguel', cat: 'moradia', day: 10 },
  { desc: 'condomínio', cat: 'moradia', day: 12 },
  { desc: 'conta de energia', cat: 'moradia', day: 15 },
  { desc: 'conta de água', cat: 'moradia', day: 18 },
  { desc: 'internet fibra', cat: 'moradia', day: 8 },
  { desc: 'plano de celular', cat: 'assinaturas', day: 6 },
  { desc: 'plano de saúde', cat: 'saude', day: 5 },
  { desc: 'escola dos filhos', cat: 'educacao', day: 7 },
  { desc: 'netflix', cat: 'assinaturas', day: 14 },
  { desc: 'spotify', cat: 'assinaturas', day: 20 },
  { desc: 'amazon prime', cat: 'assinaturas', day: 22 },
];

function extraIncomeCat(desc: string): CategoryId {
  if (/venda/i.test(desc)) return 'vendas';
  if (/freela|freelance/i.test(desc)) return 'renda_extra';
  return 'outros';
}

function buildScheduled(p: SeedProfile): Omit<ScheduledItem, 'id'>[] {
  const items: Omit<ScheduledItem, 'id'>[] = [
    { type: 'income', amount: p.salary, category: 'salario', description: 'salário', dayOfMonth: 5 },
    { type: 'expense', amount: p.rent, category: 'moradia', description: 'aluguel', dayOfMonth: 10 },
    { type: 'expense', amount: p.energia, category: 'moradia', description: 'conta de energia (estimativa)', dayOfMonth: 15 },
    { type: 'expense', amount: p.agua, category: 'moradia', description: 'conta de água (estimativa)', dayOfMonth: 18 },
    { type: 'expense', amount: p.internet, category: 'moradia', description: 'internet fibra', dayOfMonth: 8 },
    { type: 'expense', amount: p.telefone, category: 'assinaturas', description: 'plano de celular', dayOfMonth: 6 },
    { type: 'expense', amount: p.mercadoMensal, category: 'alimentacao', description: 'mercado mensal (provisão)', dayOfMonth: 1 },
    { type: 'expense', amount: p.transporteMensal, category: 'transporte', description: 'transporte mensal (provisão)', dayOfMonth: 1 },
  ];
  if (p.condominio) items.push({ type: 'expense', amount: p.condominio, category: 'moradia', description: 'condomínio', dayOfMonth: 12 });
  if (p.saudePlano) items.push({ type: 'expense', amount: p.saudePlano, category: 'saude', description: 'plano de saúde', dayOfMonth: 5 });
  if (p.escola) items.push({ type: 'expense', amount: p.escola, category: 'educacao', description: 'escola', dayOfMonth: 7 });
  if (p.freelance) items.push({ type: 'income', amount: p.freelance, category: 'renda_extra', description: 'freelance (estimativa)', dayOfMonth: 20 });
  for (const ex of p.extraIncome ?? []) {
    items.push({ type: 'income', amount: ex.amount, category: extraIncomeCat(ex.desc), description: `${ex.desc} (estimativa)`, dayOfMonth: 15 });
  }
  return items;
}

/** Gera o estado inicial fictício de um perfil (últimos ~7 meses + metas + programados). */
export function seedState(userId: string): FinAIState {
  const p = PROFILES[userId] ?? PROFILES.ana;
  const rand = rng(hashStr(userId));
  const transactions: Transaction[] = [];
  const now = new Date();
  const today = now.toISOString().slice(0, 10);

  const push = (type: 'income' | 'expense', amount: number, category: CategoryId, description: string, date: string) => {
    if (date > today) return;
    transactions.push({
      id: uid('tx'), type, amount: Math.round(amount * 100) / 100,
      category, description, date,
      createdAt: new Date(date + 'T12:00:00').getTime(),
    });
  };

  // 24 meses de histórico (inclui o mês atual até hoje)
  for (let back = 23; back >= 0; back--) {
    const base = new Date(now.getFullYear(), now.getMonth() - back, 1);
    const y = base.getFullYear();
    const m = base.getMonth() + 1;
    const isCurrent = back === 0;
    const lastDay = isCurrent ? now.getDate() : new Date(y, m, 0).getDate();
    const dim = (d: number) => Math.min(d, lastDay);

    // rendas
    push('income', p.salary, 'salario', 'salário', isoDate(y, m, dim(5)));
    if (p.freelance && rand() < 0.75) {
      push('income', p.freelance * (0.8 + rand() * 0.5), 'renda_extra', 'freelance', isoDate(y, m, dim(20)));
    }
    if (p.dividendo) {
      push('income', p.dividendo * (0.9 + rand() * 0.2), 'dividendos', 'dividendos de investimentos', isoDate(y, m, dim(12)));
    }
    for (const ex of p.extraIncome ?? []) {
      if (ex.months.includes(back)) {
        push('income', ex.amount, extraIncomeCat(ex.desc), ex.desc, isoDate(y, m, dim(15)));
      }
    }

    // despesas fixas
    for (const f of FIXED_EXPENSES) {
      if (f.desc === 'escola dos filhos' && !p.escola) continue;
      if ((f.desc === 'condomínio' || f.cat === 'moradia') && f.desc === 'condomínio' && !p.condominio) continue;
      const amount =
        f.desc === 'aluguel' ? p.rent :
        f.desc === 'condomínio' ? (p.condominio ?? 0) :
        f.desc === 'conta de energia' ? p.energia * (0.85 + rand() * 0.4) :
        f.desc === 'conta de água' ? p.agua * (0.9 + rand() * 0.3) :
        f.desc === 'internet fibra' ? p.internet :
        f.desc === 'plano de celular' ? p.telefone :
        f.desc === 'plano de saúde' ? (p.saudePlano ?? 0) :
        f.desc === 'escola dos filhos' ? (p.escola ?? 0) :
        f.desc === 'netflix' ? 55.9 :
        f.desc === 'spotify' ? 21.9 : 19.9;
      if (amount > 0) push('expense', amount, f.cat, f.desc, isoDate(y, m, dim(f.day)));
    }

    // provisões mensais (mercado/transporte como lançamentos agregados menores)
    push('expense', p.mercadoMensal * 0.45, 'alimentacao', 'mercado do mês (1ª quinzena)', isoDate(y, m, dim(8)));
    push('expense', p.mercadoMensal * 0.55, 'alimentacao', 'mercado do mês (2ª quinzena)', isoDate(y, m, dim(22)));
    push('expense', p.transporteMensal * 0.5, 'transporte', 'transporte (combustível/uber)', isoDate(y, m, dim(11)));
    push('expense', p.transporteMensal * 0.5, 'transporte', 'transporte (combustível/uber)', isoDate(y, m, dim(25)));

    // gastos variáveis aleatórios
    for (const v of VARIABLE_EXPENSES) {
      const [minC, maxC] = v.count;
      const n = minC + Math.floor(rand() * (maxC - minC + 1));
      for (let i = 0; i < n; i++) {
        const day = 1 + Math.floor(rand() * Math.min(lastDay, 28));
        const amount = v.min + rand() * (v.max - v.min);
        push('expense', amount, v.cat, v.desc, isoDate(y, m, day));
      }
    }

    // limite de lazer/compras (gasto "extra" agregada 1-2x/mês)
    if (rand() < 0.7) {
      push('expense', p.lazerBudget * (0.3 + rand() * 0.7), 'lazer', 'lazer do fim de semana', isoDate(y, m, 1 + Math.floor(rand() * Math.min(lastDay, 28))));
    }
    if (rand() < 0.6) {
      push('expense', p.comprasBudget * (0.3 + rand() * 0.8), 'compras', 'compras diversas', isoDate(y, m, 1 + Math.floor(rand() * Math.min(lastDay, 28))));
    }
  }

  transactions.sort((a, b) => b.date.localeCompare(a.date));

  const goals: Goal[] = [];
  if (userId === 'ana' || userId === 'carla') {
    goals.push({ id: uid('goal'), name: 'Reserva de emergência', target: 12000, deadlineMonths: 12, createdAt: Date.now() - 60 * 86400000 });
  }
  if (userId === 'bruno') {
    goals.push({ id: uid('goal'), name: 'Trocar de celular', target: 3500, deadlineMonths: 8, createdAt: Date.now() - 30 * 86400000 });
  }
  if (userId === 'diego') {
    goals.push({ id: uid('goal'), name: 'Quitar cartão', target: 4000, deadlineMonths: 6, createdAt: Date.now() - 45 * 86400000 });
  }
  if (userId === 'elisa') {
    goals.push({ id: uid('goal'), name: 'Viagem para o Nordeste', target: 6000, deadlineMonths: 10, createdAt: Date.now() - 20 * 86400000 });
  }
  if (userId === 'felipe') {
    goals.push({ id: uid('goal'), name: 'Reserva de emergência', target: 8000, deadlineMonths: 14, createdAt: Date.now() - 50 * 86400000 });
  }

  const scheduled: ScheduledItem[] = buildScheduled(p).map((s) => ({ ...s, id: uid('sch') }));

  return {
    transactions,
    goals,
    messages: [],
    tips: [],
    scheduled,
    onboardingDone: false,
  };
}
