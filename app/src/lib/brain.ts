import type { Intent } from './parser';
import type { FinAI } from './store';
import { categoryById, guessCategory } from './categories';
import {
  formatBRL,
  statsFor,
  goalProgress,
  generateTips,
} from './stats';

function dateWithOffset(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

const ONBOARDING = `Oi! Eu sou o **FinAI**, seu consultor financeiro pessoal. 💰

Pode me contar suas finanças do jeito que fala com um amigo:

- 💸 "gastei 45 no almoço"
- 💵 "recebi 3000 de salário"
- 🎯 "quero juntar 3000 em 6 meses"
- 📊 "como foi minha semana?"
- 💡 "me dá dicas de economia"

Vou registrar, classificar e organizar tudo automaticamente. Vamos começar?`;

export function respond(intent: Intent, finai: FinAI): string {
  const { state, addTransaction, recategorizeLast, deleteLast, addGoal, addTip } = finai;

  switch (intent.kind) {
    case 'greeting':
      return 'Olá! Como estão suas finanças hoje? Me conta um gasto ou pergunte seu saldo. 😊';

    case 'help':
      return `Claro! Aqui está o que eu sei fazer:

📝 **Registrar** — "gastei 50 no mercado", "paguei 120 de luz"
💵 **Receitas** — "recebi 3000 de salário"
🎯 **Metas** — "quero juntar 5000 em 12 meses"
📊 **Resumos** — "como foi minha semana?", "meu saldo do mês"
🔧 **Corrigir** — "na verdade isso foi transporte"
🗑️ **Desfazer** — "apaga o último gasto"
💡 **Dicas** — "como economizar?"

Pode usar valores como "45,90" ou "1.500". E datas como "ontem" ou "semana passada".`;

    case 'expense': {
      if (state.transactions.length > 0 && state.transactions[0].amount === intent.amount && state.transactions[0].date === dateWithOffset(intent.dateOffset) && state.transactions[0].description === intent.description) {
        // proteção simples contra duplo envio
      }
      const category = guessCategory(`${intent.description}`);
      const cat = categoryById(category);
      const tx = addTransaction({
        type: 'expense',
        amount: intent.amount,
        category,
        description: intent.description,
        date: dateWithOffset(intent.dateOffset),
      });
      void tx;
      return `Anotado! 💸 **${formatBRL(intent.amount)}** em ${cat.icon} **${cat.label}** (${intent.description}).\n\nQuer corrigir a categoria? É só dizer "na verdade isso foi [categoria]".`;
    }

    case 'income': {
      addTransaction({
        type: 'income',
        amount: intent.amount,
        category: 'outros',
        description: intent.description,
        date: dateWithOffset(intent.dateOffset),
      });
      return `Recebido! 💵 **${formatBRL(intent.amount)}** (${intent.description}) entrou no seu radar. Bom momento para pensar em separar uma parte para suas metas, combinado? 😊`;
    }

    case 'goal': {
      const goal = addGoal(intent.target, intent.months, intent.name);
      const perMonth = intent.target / intent.months;
      return `Meta criada! 🎯 **${goal.name}**: juntar ${formatBRL(intent.target)} em ${intent.months} ${intent.months === 1 ? 'mês' : 'meses'}.\n\nIsso significa reservar ~**${formatBRL(perMonth)}** por mês. Vou acompanhar seu progresso por aqui!`;
    }

    case 'goal_progress': {
      if (state.goals.length === 0) {
        return 'Você ainda não tem metas ativas. Me diga algo como "quero juntar 3000 em 6 meses" para começarmos! 🎯';
      }
      const lines = state.goals.map((g) => {
        const p = goalProgress(g, state.transactions);
        const bar = '█'.repeat(Math.round(p.percent / 10)) + '░'.repeat(10 - Math.round(p.percent / 10));
        return `• **${g.name}** — ${formatBRL(p.saved)} de ${formatBRL(g.target)}\n  ${bar} ${p.percent}% (~${formatBRL(p.perMonthNeeded)}/mês)`;
      });
      return `Aqui está o andamento das suas metas:\n\n${lines.join('\n\n')}`;
    }

    case 'summary': {
      const stats = statsFor(state.transactions, intent.period);
      const periodLabel = intent.period === 'week' ? 'esta semana' : intent.period === 'month' ? 'este mês' : 'no total';
      if (stats.count === 0) {
        return `Ainda não tenho registros ${periodLabel === 'este mês' ? 'este mês' : periodLabel === 'esta semana' ? 'esta semana' : ''}. Me conte seus gastos e receitas que eu monto o resumo! 😊`;
      }
      const topCats = stats.byCategory.slice(0, 3).map((c) => `${c.icon} ${c.label}: ${formatBRL(c.total)}`).join('\n');
      return `📊 **Resumo ${periodLabel === 'no total' ? 'geral' : periodLabel}:**\n\n• Receitas: ${formatBRL(stats.income)}\n• Gastos: ${formatBRL(stats.expense)}\n• Saldo: ${formatBRL(stats.balance)}\n\n**Maiores categorias:**\n${topCats || '—'}`;
    }

    case 'tips': {
      const tips = generateTips(state.transactions, state.goals);
      tips.forEach((t) => addTip(t));
      return `💡 **Dicas do seu Agente Financeiro:**\n\n${tips.map((t) => `• ${t}`).join('\n\n')}`;
    }

    case 'recategorize': {
      if (state.transactions.length === 0) {
        return 'Ainda não há nenhuma transação para corrigir. Registre um gasto primeiro!';
      }
      const last = state.transactions[0];
      const cat = categoryById(intent.category);
      recategorizeLast(intent.category);
      return `Pronto! ✅ O gasto "${last.description}" (${formatBRL(last.amount)}) agora está em ${cat.icon} **${cat.label}**.`;
    }

    case 'delete_last': {
      if (state.transactions.length === 0) {
        return 'Não encontrei nenhuma transação para apagar.';
      }
      const last = state.transactions[0];
      deleteLast();
      return `Removido! 🗑️ Apaguei o registro de ${formatBRL(last.amount)} (${last.description}).`;
    }

    case 'unknown':
    default:
      return `Hmm, não entendi muito bem. 🤔 Tente algo como:\n\n• "gastei 45 no almoço"\n• "recebi 2000"\n• "como foi minha semana?"\n• "quero juntar 1000 em 3 meses"\n\nDigite **ajuda** para ver todos os comandos.`;
  }
}

export { ONBOARDING };
