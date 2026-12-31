import type { Intent } from './parser';
import type { FinAI } from './store';
import type { Lang } from './prefs';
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

const S = {
  pt: {
    greeting: (n: string) => n
      ? `Olá, ${n}! 👋 Como estão suas finanças hoje? Me conta um gasto ou pergunte seu saldo.`
      : 'Olá! 👋 Como estão suas finanças hoje? Me conta um gasto ou pergunte seu saldo.',
    help: `Claro! Aqui está o que eu sei fazer:\n\n📝 **Registrar** — "gastei 50 no mercado", "paguei 120 de luz"\n💵 **Receitas** — "recebi 2000"\n🎯 **Metas** — "quero juntar 5000 em 12 meses"\n📊 **Resumos** — "como foi minha semana?", "meu saldo do mês"\n🔧 **Corrigir** — "na verdade isso foi transporte"\n🗑️ **Desfazer** — "apaga o último gasto"\n💡 **Dicas** — "como economizar?"\n\nPode usar valores como "45,90" ou "1.500". E datas como "ontem" ou "semana passada".`,
    expenseOk: (amt: string, icon: string, label: string, desc: string) =>
      `Anotado! 💸 **${amt}** em ${icon} **${label}** (${desc}).\n\nQuer corrigir a categoria? É só dizer "na verdade isso foi [categoria]".`,
    incomeOk: (amt: string, desc: string) =>
      `Recebido! 💵 **${amt}** (${desc}) entrou no seu radar. Bom momento para pensar em separar uma parte para suas metas, combinado? 😊`,
    goalOk: (name: string, target: string, months: number, perMonth: string) =>
      `Meta criada! 🎯 **${name}**: juntar ${target} em ${months} ${months === 1 ? 'mês' : 'meses'}.\n\nIsso significa reservar ~**${perMonth}** por mês. Vou acompanhar seu progresso por aqui!`,
    noGoals: 'Você ainda não tem metas ativas. Me diga algo como "quero juntar 3000 em 6 meses" para começarmos! 🎯',
    goalsTitle: 'Aqui está o andamento das suas metas:',
    goalLine: (name: string, saved: string, target: string, bar: string, pct: number, per: string) =>
      `• **${name}** — ${saved} de ${target}\n  ${bar} ${pct}% (~${per}/mês)`,
    summaryEmpty: 'Ainda não tenho registros nesse período. Me conte seus gastos e receitas que eu monto o resumo! 😊',
    summaryTitle: (p: string) => `📊 **Resumo ${p}:**`,
    incomeLabel: 'Receitas',
    expenseLabel: 'Gastos',
    balanceLabel: 'Saldo',
    topCats: 'Maiores categorias',
    tipsTitle: '💡 **Dicas do seu Agente Financeiro:**',
    recatOk: (desc: string, amt: string, icon: string, label: string) =>
      `Pronto! ✅ O gasto "${desc}" (${amt}) agora está em ${icon} **${label}**.`,
    noTx: 'Ainda não há nenhuma transação para isso. Registre um gasto primeiro!',
    deleted: (amt: string, desc: string) => `Removido! 🗑️ Apaguei o registro de ${amt} (${desc}).`,
    unknown: `Hmm, não entendi muito bem. 🤔 Tente algo como:\n\n• "gastei 45 no almoço"\n• "recebi 2000"\n• "como foi minha semana?"\n• "quero juntar 1000 em 3 meses"\n\nDigite **ajuda** para ver todos os comandos.`,
    periodLabels: { week: 'esta semana', month: 'este mês', all: 'no total' } as Record<string, string>,
  },
  en: {
    greeting: (n: string) => n
      ? `Hi ${n}! 👋 How are your finances today? Tell me an expense or ask for your balance.`
      : 'Hi! 👋 How are your finances today? Tell me an expense or ask for your balance.',
    help: `Sure! Here's what I can do:\n\n📝 **Log** — "spent 50 on groceries", "paid 120 electricity"\n💵 **Income** — "received 2000"\n🎯 **Goals** — "save 5000 in 12 months"\n📊 **Summaries** — "how was my week?", "my monthly balance"\n🔧 **Fix** — "actually that was transport"\n🗑️ **Undo** — "delete the last expense"\n💡 **Tips** — "how can I save money?"\n\nYou can use values like "45.90" or "1,500". And dates like "yesterday" or "last week".`,
    expenseOk: (amt: string, icon: string, label: string, desc: string) =>
      `Logged! 💸 **${amt}** in ${icon} **${label}** (${desc}).\n\nWant to fix the category? Just say "actually that was [category]".`,
    incomeOk: (amt: string, desc: string) =>
      `Received! 💵 **${amt}** (${desc}) is on your radar. Great time to set aside part of it for your goals, agreed? 😊`,
    goalOk: (name: string, target: string, months: number, perMonth: string) =>
      `Goal created! 🎯 **${name}**: save ${target} in ${months} month${months === 1 ? '' : 's'}.\n\nThat means setting aside ~**${perMonth}** per month. I'll track your progress here!`,
    noGoals: 'You have no active goals yet. Tell me something like "save 3000 in 6 months" and we\'ll start! 🎯',
    goalsTitle: 'Here is the progress of your goals:',
    goalLine: (name: string, saved: string, target: string, bar: string, pct: number, per: string) =>
      `• **${name}** — ${saved} of ${target}\n  ${bar} ${pct}% (~${per}/month)`,
    summaryEmpty: 'I have no records for that period yet. Tell me your expenses and income and I\'ll build the summary! 😊',
    summaryTitle: (p: string) => `📊 **${p} summary:**`,
    incomeLabel: 'Income',
    expenseLabel: 'Spending',
    balanceLabel: 'Balance',
    topCats: 'Top categories',
    tipsTitle: '💡 **Tips from your Financial Agent:**',
    recatOk: (desc: string, amt: string, icon: string, label: string) =>
      `Done! ✅ The expense "${desc}" (${amt}) is now in ${icon} **${label}**.`,
    noTx: 'There are no transactions yet. Log an expense first!',
    deleted: (amt: string, desc: string) => `Removed! 🗑️ I deleted the record of ${amt} (${desc}).`,
    unknown: `Hmm, I didn't quite get that. 🤔 Try something like:\n\n• "spent 45 on lunch"\n• "received 2000"\n• "how was my week?"\n• "save 1000 in 3 months"\n\nType **help** to see all commands.`,
    periodLabels: { week: 'this week', month: 'this month', all: 'overall' } as Record<string, string>,
  },
} as const;

export function respond(intent: Intent, finai: FinAI, userName = '', lang: Lang = 'pt'): string {
  const s = S[lang];
  const { state, addTransaction, recategorizeLast, deleteLast, addGoal, addTip } = finai;

  switch (intent.kind) {
    case 'greeting':
      return s.greeting(userName.trim());

    case 'help':
      return s.help;

    case 'expense': {
      const category = intent.category ?? guessCategory(intent.description);
      const cat = categoryById(category);
      addTransaction({
        type: 'expense',
        amount: intent.amount,
        category,
        description: intent.description,
        date: dateWithOffset(intent.dateOffset),
      });
      return s.expenseOk(formatBRL(intent.amount), cat.icon, cat.label, intent.description);
    }

    case 'income': {
      addTransaction({
        type: 'income',
        amount: intent.amount,
        category: intent.category ?? guessCategory(intent.description),
        description: intent.description,
        date: dateWithOffset(intent.dateOffset),
      });
      return s.incomeOk(formatBRL(intent.amount), intent.description);
    }

    case 'goal': {
      const goal = addGoal(intent.target, intent.months, intent.name);
      const perMonth = intent.target / intent.months;
      return s.goalOk(goal.name, formatBRL(intent.target), intent.months, formatBRL(perMonth));
    }

    case 'goal_progress': {
      if (state.goals.length === 0) return s.noGoals;
      const lines = state.goals.map((g) => {
        const p = goalProgress(g, state.transactions);
        const bar = '█'.repeat(Math.round(p.percent / 10)) + '░'.repeat(10 - Math.round(p.percent / 10));
        return s.goalLine(g.name, formatBRL(p.saved), formatBRL(g.target), bar, p.percent, formatBRL(p.perMonthNeeded));
      });
      return `${s.goalsTitle}\n\n${lines.join('\n\n')}`;
    }

    case 'summary': {
      const stats = statsFor(state.transactions, intent.period);
      const periodLabel = s.periodLabels[intent.period] ?? s.periodLabels.month;
      if (stats.count === 0) return s.summaryEmpty;
      const topCats = stats.byCategory.slice(0, 3).map((c) => `${c.icon} ${c.label}: ${formatBRL(c.total)}`).join('\n');
      return `${s.summaryTitle(periodLabel)}\n\n• ${s.incomeLabel}: ${formatBRL(stats.income)}\n• ${s.expenseLabel}: ${formatBRL(stats.expense)}\n• ${s.balanceLabel}: ${formatBRL(stats.balance)}\n\n**${s.topCats}:**\n${topCats || '—'}`;
    }

    case 'tips': {
      const tips = generateTips(state.transactions, state.goals);
      tips.forEach((tip) => addTip(tip));
      return `${s.tipsTitle}\n\n${tips.map((tip) => `• ${tip}`).join('\n\n')}`;
    }

    case 'recategorize': {
      if (state.transactions.length === 0) return s.noTx;
      const last = state.transactions[0];
      const cat = categoryById(intent.category);
      recategorizeLast(intent.category);
      return s.recatOk(last.description, formatBRL(last.amount), cat.icon, cat.label);
    }

    case 'delete_last': {
      if (state.transactions.length === 0) return s.noTx;
      const last = state.transactions[0];
      deleteLast();
      return s.deleted(formatBRL(last.amount), last.description);
    }

    case 'unknown':
    default:
      return s.unknown;
  }
}
