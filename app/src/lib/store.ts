import { useCallback, useEffect, useState } from 'react';
import type { FinAIState, Transaction, Goal, ChatMessage, Tip } from '../types';

const STORAGE_KEY = 'finai-state-v1';

const DEFAULT_STATE: FinAIState = {
  transactions: [],
  goals: [],
  messages: [],
  tips: [],
  onboardingDone: false,
};

function loadState(): FinAIState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as FinAIState;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

let counter = 0;
export function uid(prefix = 'id'): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useFinAI() {
  const [state, setState] = useState<FinAIState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addTransaction = useCallback((tx: Omit<Transaction, 'id' | 'createdAt'>) => {
    const full: Transaction = { ...tx, id: uid('tx'), createdAt: Date.now() };
    setState((s) => ({ ...s, transactions: [full, ...s.transactions] }));
    return full;
  }, []);

  const recategorizeLast = useCallback((category: Transaction['category']) => {
    setState((s) => {
      if (s.transactions.length === 0) return s;
      const [first, ...rest] = s.transactions;
      return { ...s, transactions: [{ ...first, category }, ...rest] };
    });
  }, []);

  const deleteLast = useCallback(() => {
    setState((s) => {
      if (s.transactions.length === 0) return s;
      const [, ...rest] = s.transactions;
      return { ...s, transactions: rest };
    });
  }, []);

  const addGoal = useCallback((target: number, deadlineMonths: number, name: string) => {
    const goal: Goal = { id: uid('goal'), name, target, deadlineMonths, createdAt: Date.now() };
    setState((s) => ({ ...s, goals: [...s.goals, goal] }));
    return goal;
  }, []);

  const addMessage = useCallback((role: ChatMessage['role'], text: string) => {
    const msg: ChatMessage = { id: uid('msg'), role, text, timestamp: Date.now() };
    setState((s) => ({ ...s, messages: [...s.messages, msg] }));
    return msg;
  }, []);

  const addTip = useCallback((text: string) => {
    const tip: Tip = { id: uid('tip'), text, createdAt: Date.now() };
    setState((s) => ({ ...s, tips: [tip, ...s.tips].slice(0, 10) }));
    return tip;
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT_STATE);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((s) => ({ ...s, onboardingDone: true }));
  }, []);

  return {
    state,
    addTransaction,
    recategorizeLast,
    deleteLast,
    addGoal,
    addMessage,
    addTip,
    resetAll,
    completeOnboarding,
  };
}

export type FinAI = ReturnType<typeof useFinAI>;
