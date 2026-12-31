import type { CategoryId } from '../types';
import { guessCategory, findCategoryMention, normalize } from './categories';

export type Intent =
  | { kind: 'expense'; amount: number; description: string; dateOffset: number }
  | { kind: 'income'; amount: number; description: string; dateOffset: number }
  | { kind: 'goal'; target: number; months: number; name: string }
  | { kind: 'goal_progress' }
  | { kind: 'summary'; period: 'week' | 'month' | 'all' }
  | { kind: 'tips' }
  | { kind: 'recategorize'; category: CategoryId }
  | { kind: 'delete_last' }
  | { kind: 'help' }
  | { kind: 'greeting' }
  | { kind: 'unknown' };

const EXPENSE_VERBS = ['gastei', 'paguei', 'comprei', 'gasto', 'despesa', 'tirei', 'saiu', 'debitou', 'pago'];
const INCOME_VERBS = ['recebi', 'ganhei', 'entrou', 'receita', 'salario', 'salário', 'deposito', 'depósito', 'rendeu', 'vendi'];
const SUMMARY_WORDS = ['resumo', 'saldo', 'quanto gastei', 'quanto ganhei', 'relatorio', 'relatório', 'extrato', 'fatura'];
const TIP_WORDS = ['dica', 'dicas', 'economizar', 'economia', 'como poupar', 'reduzir gastos'];
const HELP_WORDS = ['ajuda', 'help', 'o que voce faz', 'o que você faz', 'comandos'];
const DELETE_WORDS = ['apaga', 'apague', 'remove', 'remova', 'deleta', 'exclui', 'cancela ultimo', 'desfaz'];
const GREETING_WORDS = ['oi', 'ola', 'olá', 'bom dia', 'boa tarde', 'boa noite', 'hey', 'eai', 'e ai'];

function extractAmount(text: string): number | null {
  // Aceita "45", "45,90", "1.500" (milhar), "R$ 45,90"
  const re = /(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?/g;
  let m: RegExpExecArray | null;
  let amount: number | null = null;
  while ((m = re.exec(text)) !== null) {
    const intPart = m[1].replace(/\./g, '');
    const decPart = m[2] ?? '';
    const value = parseFloat(intPart + (decPart ? '.' + decPart.padEnd(2, '0').slice(0, 2) : ''));
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 20);
    const before = text.slice(Math.max(0, m.index - 15), m.index);
    // ignora números que são durações temporais ("6 meses", "2 anos", "semana passada")
    if (/^\s*(mes|meses|ano|anos|semana|semanas|dia|dias)\b/.test(after)) continue;
    if (/\b(em|ha|há|faz|durante|ultimos|últimos|ultimas|últimas)\s*$/.test(before) && /mes|ano|semana|dia/.test(after.slice(0, 12))) continue;
    amount = value;
  }
  return amount && amount > 0 ? amount : null;
}

function extractMonths(text: string): number | null {
  const m = text.match(/(\d+)\s*(mes|meses|mês)/);
  if (m) return parseInt(m[1], 10);
  if (/semestre/.test(text)) return 6;
  if (/ano/.test(text)) return 12;
  return null;
}

function extractDateOffset(text: string): number {
  if (/anteontem/.test(text)) return -2;
  if (/ontem/.test(text)) return -1;
  if (/semana passada|semana retrasada/.test(text)) return -7;
  if (/mes passado|mês passado/.test(text)) return -30;
  return 0;
}

function cleanDescription(text: string, amountStr: string | null): string {
  let d = text;
  // remove verbos de ação e valores
  d = d.replace(/\b(gastei|paguei|comprei|gasto|despesa|tirei|saiu|debitou|recebi|ganhei|entrou|receita|salario|salário|deposito|depósito|quero|juntar|poupar|economizar|para|em|de|do|da|no|na|um|uma|o|a|r\$)\b/g, ' ');
  if (amountStr) d = d.replace(amountStr, ' ');
  d = d.replace(/\s+/g, ' ').trim();
  return d.slice(0, 60) || 'Transação';
}

export function parseIntent(raw: string): Intent {
  const text = normalize(raw.trim());
  if (!text) return { kind: 'unknown' };

  // Saudações curtas
  if (GREETING_WORDS.some((w) => text === w || text === `oi ${w}` || text.startsWith(w + ' ')) && text.length < 25) {
    if (/financ|dinheiro|ajuda|app/.test(text)) return { kind: 'help' };
    return { kind: 'greeting' };
  }

  // Ajuda
  if (HELP_WORDS.some((w) => text.includes(w))) return { kind: 'help' };

  // Dicas
  if (TIP_WORDS.some((w) => text.includes(w)) && !EXPENSE_VERBS.some((v) => text.includes(v))) {
    return { kind: 'tips' };
  }

  // Apagar último
  if (DELETE_WORDS.some((w) => text.includes(w)) && /(ultimo|último|transacao|transação|gasto)/.test(text)) {
    return { kind: 'delete_last' };
  }

  // Recategorização: "na verdade isso foi transporte", "isso era lazer", "mude para saude"
  if (/(na verdade|isso|isto|esse gasto|último).*(foi|era|eh|é)|mude|troque|corrija/.test(text)) {
    const cat = findCategoryMention(text);
    if (cat) return { kind: 'recategorize', category: cat };
  }

  // Resumo
  if (SUMMARY_WORDS.some((w) => text.includes(w)) || /como (foi|estou|vai) minha/.test(text) || /minha semana|meu mes|meu mês/.test(text)) {
    let period: 'week' | 'month' | 'all' = 'month';
    if (/semana/.test(text)) period = 'week';
    else if (/tudo|geral|todo|historia|história|desde/.test(text)) period = 'all';
    return { kind: 'summary', period };
  }

  // Meta: "quero juntar 3000 em 6 meses", "meta de 5000 para viagem"
  if (/(quero|pretendo|vou)\s*(juntar|poupar|economizar|guardar)/.test(text) || /\bmeta\b/.test(text)) {
    const amount = extractAmount(text);
    const months = extractMonths(text) ?? 6;
    if (amount) {
      const nameMatch = text.match(/(?:para|de)\s+([a-zà-ú ]{3,30})$/);
      const name = nameMatch ? nameMatch[1].trim() : 'Objetivo financeiro';
      return { kind: 'goal', target: amount, months, name };
    }
  }

  // Progresso de meta
  if (/progresso|andamento|como esta.*meta|status.*meta|minhas metas/.test(text)) {
    return { kind: 'goal_progress' };
  }

  // Receita
  if (INCOME_VERBS.some((v) => text.includes(v)) && !EXPENSE_VERBS.some((v) => text.includes(v))) {
    const amount = extractAmount(text);
    if (amount) {
      return {
        kind: 'income',
        amount,
        description: cleanDescription(text, String(amount).replace('.', ',')),
        dateOffset: extractDateOffset(text),
      };
    }
  }

  // Despesa
  if (EXPENSE_VERBS.some((v) => text.includes(v))) {
    const amount = extractAmount(text);
    if (amount) {
      return {
        kind: 'expense',
        amount,
        description: cleanDescription(text, null),
        dateOffset: extractDateOffset(text),
      };
    }
  }

  // Fallback: se tem valor + categoria, assume despesa
  const amount = extractAmount(text);
  if (amount && findCategoryMention(text)) {
    return { kind: 'expense', amount, description: cleanDescription(text, null), dateOffset: extractDateOffset(text) };
  }

  return { kind: 'unknown' };
}

export function guessCategoryFor(text: string): CategoryId {
  return guessCategory(text);
}
