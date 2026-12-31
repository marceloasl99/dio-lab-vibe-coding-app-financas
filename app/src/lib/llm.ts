import type { Intent } from './parser';
import type { CategoryId } from '../types';

/**
 * Camada de IA do FinAI — endpoints gratuitos de terceiros (OpenAI-compatible).
 *
 * ⚠️ Uso estritamente educacional: esses serviços não têm SLA, podem sair do ar
 * ou mudar de comportamento sem aviso. O app sempre cai no parser local quando
 * eles falham — nunca fica sem resposta.
 *
 * Ordem de tentativa: apiaifree → flm (fallback) → parser local.
 */
const PROVIDERS = [
  'https://api.apiaifree.com/v1/chat/completions',
  'https://flm.stonech.at/v1/chat/completions',
];

const MODEL = 'free-ai';
const TIMEOUT_MS = 8000;

const VALID_KINDS = [
  'expense', 'income', 'goal', 'goal_progress', 'summary', 'tips',
  'recategorize', 'delete_last', 'help', 'greeting', 'unknown',
] as const;

const VALID_CATEGORIES = [
  'alimentacao', 'transporte', 'moradia', 'lazer', 'saude',
  'educacao', 'compras', 'assinaturas', 'outros',
] as const;

const SYSTEM_PROMPT = `Você é um classificador de intenções para um app brasileiro de finanças pessoais chamado FinAI. O usuário conversa em português do Brasil, de forma livre e informal.

Analise a mensagem e responda APENAS com um JSON válido (sem markdown, sem explicação) no formato:
{
  "kind": "expense|income|goal|goal_progress|summary|tips|recategorize|delete_last|help|greeting|unknown",
  "amount": número ou null,
  "description": "descrição curta do gasto/receita em PT-BR ou null",
  "category": "alimentacao|transporte|moradia|lazer|saude|educacao|compras|assinaturas|outros ou null",
  "dateOffset": "hoje|ontem|anteontem|semana_passada|mes_passado",
  "months": número ou null,
  "name": "nome da meta ou null",
  "period": "week|month|all ou null"
}

Regras:
- "expense" = gasto/despesa (gastei, paguei, comprei, saiu, etc.)
- "income" = receita/entrada (recebi, ganhei, salário, freelance, etc.)
- "goal" = criar meta de economia ("quero juntar X", "reserva de emergência de X")
- "recategorize" = corrigir categoria do último lançamento
- "summary" = pedir resumo/saldo/relatório
- "tips" = pedir dicas de economia
- "delete_last" = apagar último lançamento
- "help" = pedir ajuda/comandos; "greeting" = só saudação; "unknown" = não entendeu
- amount: valor monetário principal (nunca use números de prazo como "6 meses" ou "2 anos")
- description: resumo limpo da transação (ex.: "almoço", "salário", "reserva de emergência"), sem verbos nem valores
- dateOffset: offset temporal mencionado; use "hoje" se não houver
- Em "goal", extraia target no amount e o nome do objetivo em "name"
- Se a mensagem for ambígua mas claramente sobre dinheiro, prefira "expense" ou "income"`;

interface LLMJson {
  kind?: string;
  amount?: number | null;
  description?: string | null;
  category?: string | null;
  dateOffset?: string | null;
  months?: number | null;
  name?: string | null;
  period?: string | null;
}

function mapDateOffset(v: string | null | undefined): number {
  switch (v) {
    case 'ontem': return -1;
    case 'anteontem': return -2;
    case 'semana_passada': return -7;
    case 'mes_passado': return -30;
    default: return 0;
  }
}

function toCategory(v: string | null | undefined): CategoryId | null {
  return VALID_CATEGORIES.includes(v as never) ? (v as CategoryId) : null;
}

/** Converte a resposta JSON do LLM no tipo Intent interno. Retorna null se inválido. */
export function jsonToIntent(j: LLMJson): Intent | null {
  if (!j.kind || !VALID_KINDS.includes(j.kind as never)) return null;
  const kind = j.kind as (typeof VALID_KINDS)[number];

  switch (kind) {
    case 'expense':
    case 'income': {
      if (!j.amount || j.amount <= 0) return null;
      const category = toCategory(j.category);
      return {
        kind,
        amount: j.amount,
        description: (j.description ?? '').trim() || (kind === 'income' ? 'Receita' : 'Gasto'),
        dateOffset: mapDateOffset(j.dateOffset),
        ...(category ? { category } : {}),
      };
    }
    case 'goal': {
      if (!j.amount || j.amount <= 0) return null;
      return {
        kind: 'goal',
        target: j.amount,
        months: typeof j.months === 'number' && j.months > 0 ? j.months : 6,
        name: (j.name ?? 'Objetivo financeiro').trim(),
      };
    }
    case 'summary':
      return {
        kind: 'summary',
        period: j.period === 'week' || j.period === 'all' ? j.period : 'month',
      };
    case 'recategorize': {
      const cat = toCategory(j.category);
      if (!cat) return null;
      return { kind: 'recategorize', category: cat };
    }
    case 'goal_progress':
    case 'tips':
    case 'delete_last':
    case 'help':
    case 'greeting':
    case 'unknown':
      return { kind };
    default:
      return null;
  }
}

async function askProvider(url: string, text: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: text },
        ],
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Interpreta uma mensagem usando os endpoints gratuitos (com fallback em cadeia).
 * Retorna um Intent ou null — o chamador cai no parser local nesse caso.
 */
export async function interpretWithLLM(text: string): Promise<Intent | null> {
  for (const url of PROVIDERS) {
    const raw = await askProvider(url, text);
    if (!raw) continue;
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) continue;
    try {
      const intent = jsonToIntent(JSON.parse(match[0]) as LLMJson);
      if (intent) return intent;
    } catch {
      // tenta o próximo provider
    }
  }
  return null;
}
