export type CategoryId =
  | 'alimentacao'
  | 'transporte'
  | 'moradia'
  | 'lazer'
  | 'saude'
  | 'educacao'
  | 'compras'
  | 'assinaturas'
  | 'salario'
  | 'renda_extra'
  | 'vendas'
  | 'dividendos'
  | 'outros';

export interface Transaction {
  id: string;
  type: 'expense' | 'income';
  amount: number;
  category: CategoryId;
  description: string;
  date: string; // ISO yyyy-mm-dd
  createdAt: number;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  deadlineMonths: number;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  text: string;
  timestamp: number;
}

export interface Tip {
  id: string;
  text: string;
  createdAt: number;
}

export interface ScheduledItem {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: CategoryId;
  description: string;
  dayOfMonth: number; // 1-31, dia de vencimento recorrente mensal
}

export interface FinAIState {
  transactions: Transaction[];
  goals: Goal[];
  messages: ChatMessage[];
  tips: Tip[];
  scheduled: ScheduledItem[];
  onboardingDone: boolean;
}
