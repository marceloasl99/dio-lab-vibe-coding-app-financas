import type { CategoryId } from '../types';
import { guessCategory, findCategoryMention, normalize } from './categories';

export type Intent =
  | { kind: 'expense'; amount: number; description: string; dateOffset: number; category?: CategoryId }
  | { kind: 'income'; amount: number; description: string; dateOffset: number; category?: CategoryId }
  | { kind: 'goal'; target: number; months: number; name: string }
  | { kind: 'goal_progress' }
  | { kind: 'summary'; period: 'week' | 'month' | 'all' }
  | { kind: 'tips' }
  | { kind: 'recategorize'; category: CategoryId }
  | { kind: 'delete_last' }
  | { kind: 'help' }
  | { kind: 'greeting' }
  | { kind: 'unknown' };

const EXPENSE_VERBS = ['gastei', 'paguei', 'comprei', 'gasto', 'despesa', 'tirei', 'saiu', 'debitou', 'pago', 'spent', 'spend', 'paid', 'pay', 'bought', 'purchase', 'cost'];
const INCOME_VERBS = ['recebi', 'ganhei', 'entrou', 'receita', 'salario', 'salário', 'deposito', 'depósito', 'rendeu', 'vendi', 'received', 'earn', 'earned', 'salary', 'freelance', 'got paid', 'income'];
const SUMMARY_WORDS = ['resumo', 'saldo', 'quanto gastei', 'quanto ganhei', 'relatorio', 'relatório', 'extrato', 'fatura', 'summary', 'balance', 'report', 'how much', 'statement'];
const TIP_WORDS = ['dica', 'dicas', 'economizar', 'economia', 'como poupar', 'reduzir gastos', 'tips', 'saving tips', 'save money', 'how to save'];
const HELP_WORDS = ['ajuda', 'help', 'o que voce faz', 'o que você faz', 'comandos', 'commands', 'what can you do'];
const DELETE_WORDS = ['apaga', 'apague', 'remove', 'remova', 'deleta', 'exclui', 'cancela ultimo', 'desfaz', 'delete', 'remove', 'undo'];
const GREETING_WORDS = ['oi', 'ola', 'olá', 'bom dia', 'boa tarde', 'boa noite', 'hey', 'eai', 'e ai', 'hi', 'hello', 'good morning', 'good afternoon', 'good evening'];

function extractAmounts(text: string): number[] {
  const re = /(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?/g;
  const out: number[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const intPart = m[1].replace(/\./g, '');
    const decPart = m[2] ?? '';
    const value = parseFloat(intPart + (decPart ? '.' + decPart.padEnd(2, '0').slice(0, 2) : ''));
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 20);
    const before = text.slice(Math.max(0, m.index - 15), m.index);
    if (/^\s*(mes|meses|ano|anos|semana|semanas|dia|dias)\b/.test(after)) continue;
    if (/\b(em|ha|há|faz|durante|ultimos|últimos|ultimas|últimas)\s*$/.test(before) && /mes|ano|semana|dia/.test(after.slice(0, 12))) continue;
    if (value > 0) out.push(value);
  }
  return out;
}

function extractAmount(text: string): number | null {
  const all = extractAmounts(text);
  return all.length ? all[all.length - 1] : null;
}

function extractMonths(text: string): number | null {
  const m = text.match(/(\d+)\s*(mes|meses|mês)/);
  if (m) return parseInt(m[1], 10);
  if (/semestre/.test(text)) return 6;
  if (/ano/.test(text)) return 12;
  return null;
}

function extractDateOffset(text: string): number {
  if (/anteontem|day before yesterday/.test(text)) return -2;
  if (/ontem|yesterday/.test(text)) return -1;
  if (/semana passada|semana retrasada|last week/.test(text)) return -7;
  if (/mes passado|mês passado|last month/.test(text)) return -30;
  return 0;
}

function cleanDescription(text: string, amountStr: string | null): string {
  let d = text;
  // remove verbos de ação e valores
  d = d.replace(/\b(gastei|paguei|comprei|gasto|despesa|tirei|saiu|debitou|recebi|ganhei|entrou|receita|salario|salário|deposito|depósito|quero|juntar|poupar|economizar|guardar|foi|era|e|eh|este|esta|estes|estas|mes|mês|reais|real|brl|por|pra|minha|meu|me|uns|umas|uns|foi|valor|de|do|da|no|na|um|uma|o|a|r\$)\b/g, ' ');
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

  // Meta: "quero juntar 3000 em 6 meses", "reserva de emergência de 5000"
  if (/(quero|pretendo|vou)\s*(juntar|poupar|economizar|guardar|criar|fazer|montar)/.test(text) || /\bmeta\b|\breserva\b/.test(text) || /(want|wanna|plan) to (save|build)/.test(text) || /\bsaving goal\b/.test(text)) {
    // Quando há valor mensal ("200 por mes"), o alvo é o PRIMEIRO valor citado
    const amounts = extractAmounts(text);
    const monthlyHint = /por mes|\/mes|mensal|por mes|per month|a month|monthly/.test(text);
    const amount = amounts.length ? (monthlyHint && amounts.length > 1 ? amounts[0] : amounts[amounts.length - 1]) : null;
    const months = extractMonths(text) ?? (monthlyHint ? 12 : 6);
    if (amount) {
      let name = 'Objetivo financeiro';
      if (/reserva/.test(text)) name = 'Reserva de emergência';
      else {
        const nameMatch = text.match(/(?:para|de)\s+([a-zà-ú ]{3,30})$/);
        if (nameMatch) name = nameMatch[1].trim();
      }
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
      const desc = cleanDescription(text, String(amount).replace('.', ','));
      return {
        kind: 'income',
        amount,
        description: desc === 'Transação' ? 'Receita' : desc,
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
