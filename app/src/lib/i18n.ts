import type { Lang } from './prefs';

const pt: Record<string, string> = {
  // genérico
  tagline: 'Suas finanças por conversa',
  loading: 'carregando…',
  // tela de perfis
  pickWho: 'Quem vai usar hoje?',
  disclaimerTitle: 'Projeto educacional',
  disclaimerBody:
    'Demonstração do desafio DIO de Vibe Coding. Não há login nem senha: escolha um dos 6 perfis fictícios abaixo. Cada perfil guarda seus próprios dados somente neste navegador (localStorage) — nada é enviado para servidores do app.',
  wipeAll: 'Apagar dados de todos os perfis',
  wipeConfirm: 'Apagar os dados de TODOS os perfis neste navegador?',
  wipeDone: 'Dados apagados. Recarregue a página.',
  trocarPerfil: 'trocar',
  // abas
  tabAssistant: 'Assistente',
  tabAnalysis: 'Análise',
  tabHelp: 'Ajuda',
  tabProfile: 'Perfil',
  // KPIs
  saldoTotal: 'Saldo total',
  receitasMes: 'Receitas do mês',
  gastosMes: 'Gastos do mês',
  // gráficos
  graficos: 'Gráficos',
  entradasSaidas: 'Entradas × Saídas por categoria',
  fluxoPeriodo: 'Fluxo mensal',
  porCategoria: 'Por categoria',
  periodoMesAtual: 'Mês atual',
  periodoMesAnterior: 'Mês anterior',
  periodo12m: 'Últimos 12 meses',
  periodo24m: 'Últimos 24 meses',
  periodoCustom: 'Período personalizado',
  de: 'De',
  ate: 'Até',
  aplicar: 'Aplicar',
  entradas: 'Entradas',
  saidas: 'Saídas',
  saldo: 'Saldo',
  semDados: 'Sem dados neste período',
  metas: 'Metas',
  dicasAgente: 'Dicas do agente',
  // perfil
  meusDados: 'Meus dados',
  perfilFicticio: 'Perfil fictício de demonstração',
  membroDesde: 'Na demonstração desde',
  transacoesRecentes: 'Transações recentes',
  nenhumaTransacao: 'Nenhuma transação ainda. Comece conversando!',
  exportarJson: 'Exportar JSON',
  apagarDados: 'Apagar todos os dados',
  apagarConfirm: 'Apagar todos os dados deste perfil?',
  dadosExportados: 'Dados exportados!',
  consentimento: 'Dados 100% fictícios, armazenados apenas neste navegador. Nenhuma instituição financeira está conectada.',
  // chat
  chatPlaceholder: 'Experimente: "gastei 50 no mercado" ou "como foi minha semana?"',
  enviar: 'Enviar',
  // ajuda
  ajudaTitulo: 'Como usar o FinAI',
  ajudaIntro: 'O FinAI é um app de finanças pessoais que funciona por conversa. Não existem formulários: você escreve como falaria com um amigo.',
  ajudaPasso1: '1. Escolha um perfil fictício na tela inicial (sem login, só demonstração).',
  ajudaPasso2: '2. Registre gastos e receitas em linguagem natural: "gastei 45 no almoço", "recebi 3000 de salário".',
  ajudaPasso3: '3. Crie metas: "quero juntar 3000 em 6 meses" ou "reserva de emergência de 5000".',
  ajudaPasso4: '4. Peça resumos e dicas: "como foi minha semana?", "me dá dicas de economia".',
  ajudaPasso5: '5. Corrija com "na verdade isso foi transporte" ou apague com "apaga o último gasto".',
  ajudaComandos: 'Comandos que eu entendo',
  ajudaObs: 'Cada perfil tem dados isolados neste navegador. Use a aba Análise para gráficos e a aba Perfil para seus dados.',
  // rodapé
  footerDisclaimer: 'Projeto educacional para fins de demonstração. Todos os dados são fictícios e ficam apenas no navegador. Nenhuma instituição financeira está conectada.',
  apiLog: 'Log da API (dev)',
  apiLogVazio: 'Nenhuma chamada ainda. Converse no Assistente para gerar tráfego.',
  apiLimpar: 'Limpar',
  // painel lateral
  resumoMes: 'Resumo do mês',
  programadosFuturos: 'Lançamentos programados',
  proximasOcorrencias: 'Próximas ocorrências',
  saldoProjetado: 'Saldo estimado p/ fim do mês',
  semProgramados: 'Nenhum lançamento programado ainda.',
  ateDia: 'até dia',
};

const en: Record<string, string> = {
  tagline: 'Your finances, through conversation',
  loading: 'loading…',
  pickWho: 'Who is using today?',
  disclaimerTitle: 'Educational project',
  disclaimerBody:
    'Demo of the DIO Vibe Coding challenge. No login or password: pick one of the 6 fictional profiles below. Each profile stores its own data only in this browser (localStorage) — nothing is sent to app servers.',
  wipeAll: 'Delete all profiles data',
  wipeConfirm: 'Delete ALL profiles data in this browser?',
  wipeDone: 'Data deleted. Reload the page.',
  trocarPerfil: 'switch',
  tabAssistant: 'Assistant',
  tabAnalysis: 'Analysis',
  tabHelp: 'Help',
  tabProfile: 'Profile',
  saldoTotal: 'Total balance',
  receitasMes: 'Income this month',
  gastosMes: 'Spending this month',
  graficos: 'Charts',
  entradasSaidas: 'Income × Expenses by category',
  fluxoPeriodo: 'Monthly flow',
  porCategoria: 'By category',
  periodoMesAtual: 'Current month',
  periodoMesAnterior: 'Previous month',
  periodo12m: 'Last 12 months',
  periodo24m: 'Last 24 months',
  periodoCustom: 'Custom range',
  de: 'From',
  ate: 'To',
  aplicar: 'Apply',
  entradas: 'Income',
  saidas: 'Expenses',
  saldo: 'Balance',
  semDados: 'No data for this period',
  metas: 'Goals',
  dicasAgente: 'Agent tips',
  meusDados: 'My data',
  perfilFicticio: 'Fictional demo profile',
  membroDesde: 'In the demo since',
  transacoesRecentes: 'Recent transactions',
  nenhumaTransacao: 'No transactions yet. Start chatting!',
  exportarJson: 'Export JSON',
  apagarDados: 'Delete all data',
  apagarConfirm: 'Delete all data for this profile?',
  dadosExportados: 'Data exported!',
  consentimento: '100% fictional data, stored only in this browser. No financial institution is connected.',
  chatPlaceholder: 'Try: "spent 50 on groceries" or "how was my week?"',
  enviar: 'Send',
  ajudaTitulo: 'How to use FinAI',
  ajudaIntro: 'FinAI is a personal finance app that works through conversation. There are no forms: you type like you would talk to a friend.',
  ajudaPasso1: '1. Pick a fictional profile on the home screen (no login, demo only).',
  ajudaPasso2: '2. Log income and expenses in natural language: "spent 50 on groceries", "received 3000 salary".',
  ajudaPasso3: '3. Create goals: "save 3000 in 6 months" or "emergency fund of 5000".',
  ajudaPasso4: '4. Ask for summaries and tips: "how was my week?", "give me saving tips".',
  ajudaPasso5: '5. Fix mistakes with "actually that was transport" or delete with "delete the last expense".',
  ajudaComandos: 'Commands I understand',
  ajudaObs: 'Each profile has isolated data in this browser. Use the Analysis tab for charts and the Profile tab for your data.',
  footerDisclaimer: 'Educational project for demo purposes. All data is fictional and stays in the browser. No financial institution is connected.',
  apiLog: 'API log (dev)',
  apiLogVazio: 'No calls yet. Chat in the Assistant tab to generate traffic.',
  apiLimpar: 'Clear',
  // side panel
  resumoMes: 'Month summary',
  programadosFuturos: 'Scheduled transactions',
  proximasOcorrencias: 'Upcoming occurrences',
  saldoProjetado: 'Estimated month-end balance',
  semProgramados: 'No scheduled transactions yet.',
  ateDia: 'until day',
};

export function t(lang: Lang, key: string): string {
  return (lang === 'en' ? en : pt)[key] ?? pt[key] ?? key;
}

/** Onboarding do agente, bilíngue. */
export function onboardingText(lang: Lang, name: string): string {
  const who = name.trim();
  if (lang === 'en') {
    return `Hi${who ? `, ${who}` : ''}! I'm **FinAI**, your personal financial advisor. 💰\n\nTell me about your finances the way you'd talk to a friend:\n\n- 💸 "spent 45 on lunch"\n- 💵 "received 3000 salary"\n- 🎯 "save 3000 in 6 months"\n- 📊 "how was my week?"\n- 💡 "give me saving tips"\n\nI'll log, categorize and organize everything automatically. Shall we start?`;
  }
  return `Oi${who ? `, ${who}` : ''}! Eu sou o **FinAI**, seu consultor financeiro pessoal. 💰\n\nPode me contar suas finanças do jeito que fala com um amigo:\n\n- 💸 "gastei 45 no almoço"\n- 💵 "recebi 3000 de salário"\n- 🎯 "quero juntar 3000 em 6 meses"\n- 📊 "como foi minha semana?"\n- 💡 "me dá dicas de economia"\n\nVou registrar, classificar e organizar tudo automaticamente. Vamos começar?`;
}
