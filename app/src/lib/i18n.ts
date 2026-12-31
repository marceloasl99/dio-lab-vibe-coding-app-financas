import type { Lang } from './prefs';

const pt: Record<string, string> = {
  tagline: 'Suas finanças por conversa',
  pickWho: 'Quem vai usar hoje?',
  disclaimerTitle: 'Projeto educacional',
  disclaimerBody:
    'Demonstração do desafio DIO de Vibe Coding. Não há login nem senha: escolha um dos 6 perfis fictícios abaixo. Cada perfil guarda seus próprios dados somente neste navegador (localStorage) — nada é enviado para servidores do app.',
  wipeAll: 'Apagar dados de todos os perfis',
  wipeConfirm: 'Apagar os dados de TODOS os perfis neste navegador?',
  wipeDone: 'Dados apagados. Recarregue a página.',
  saldoTotal: 'Saldo total',
  receitasMes: 'Receitas do mês',
  gastosMes: 'Gastos do mês',
  gastosPorCategoria: 'Gastos por categoria',
  metas: 'Metas',
  dicasAgente: 'Dicas do agente',
  transacoesRecentes: 'Transações recentes',
  apagarDados: 'Apagar todos os dados',
  apagarConfirm: 'Apagar todos os dados deste perfil?',
  nenhumaTransacao: 'Nenhuma transação ainda. Comece conversando!',
  chatPlaceholder: 'Experimente: "gastei 50 no mercado" ou "como foi minha semana?"',
  graficos: 'Gráficos',
  gastosPorMes: 'Gastos por mês',
  porCategoria: 'Por categoria',
  saldoAcumulado: 'Saldo acumulado',
  modo2d: '2D',
  modo3d: '3D',
  vsMesAnterior: 'vs mês ant.',
  semDados: 'Sem dados neste período',
  total: 'total',
};

const en: Record<string, string> = {
  tagline: 'Your finances, through conversation',
  pickWho: 'Who is using today?',
  disclaimerTitle: 'Educational project',
  disclaimerBody:
    'Demo of the DIO Vibe Coding challenge. No login or password: pick one of the 6 fictional profiles below. Each profile stores its own data only in this browser (localStorage) — nothing is sent to app servers.',
  wipeAll: 'Delete all profiles data',
  wipeConfirm: 'Delete ALL profiles data in this browser?',
  wipeDone: 'Data deleted. Reload the page.',
  saldoTotal: 'Total balance',
  receitasMes: 'Income this month',
  gastosMes: 'Spending this month',
  gastosPorCategoria: 'Spending by category',
  metas: 'Goals',
  dicasAgente: 'Agent tips',
  transacoesRecentes: 'Recent transactions',
  apagarDados: 'Delete all data',
  apagarConfirm: 'Delete all data for this profile?',
  nenhumaTransacao: 'No transactions yet. Start chatting!',
  chatPlaceholder: 'Try: "spent 50 on groceries" or "how was my week?"',
  graficos: 'Charts',
  gastosPorMes: 'Spending by month',
  porCategoria: 'By category',
  saldoAcumulado: 'Accumulated balance',
  modo2d: '2D',
  modo3d: '3D',
  vsMesAnterior: 'vs prev. month',
  semDados: 'No data for this period',
  total: 'total',
};

export function t(lang: Lang, key: string): string {
  return (lang === 'en' ? en : pt)[key] ?? pt[key] ?? key;
}
