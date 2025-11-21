import React, { createContext, useContext, useEffect, useReducer } from 'react';
import type { Category, Transaction } from '../types';

interface FinanceState {
  categories: Category[];
  transactions: Transaction[];
}

type FinanceAction =
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: { id: string } }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: { id: string } };

const STORAGE_KEY = 'finance-manager-state-v1';

const defaultState: FinanceState = {
  categories: [
    { id: '1', name: 'Зарплата', type: 'income', color: '#22c55e' },
    { id: '2', name: 'Еда', type: 'expense', color: '#f97316' },
    { id: '3', name: 'Транспорт', type: 'expense', color: '#3b82f6' },
  ],
  transactions: [],
};

function loadState(): FinanceState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return JSON.parse(raw) as FinanceState;
  } catch {
    return defaultState;
  }
}

function saveState(state: FinanceState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function financeReducer(state: FinanceState, action: FinanceAction): FinanceState {
  switch (action.type) {
    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };
    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter(c => c.id !== action.payload.id),
        // при удалении категории можно оставить транзакции, но пометить как "без категории"
      };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload.id),
      };
    default:
      return state;
  }
}

interface FinanceContextValue extends FinanceState {
  addCategory: (category: Omit<Category, 'id'>) => void;
  deleteCategory: (id: string) => void;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(financeReducer, undefined, loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addCategory: FinanceContextValue['addCategory'] = (category) => {
    dispatch({
      type: 'ADD_CATEGORY',
      payload: { ...category, id: crypto.randomUUID() },
    });
  };

  const deleteCategory = (id: string) => {
    dispatch({ type: 'DELETE_CATEGORY', payload: { id } });
  };

  const addTransaction: FinanceContextValue['addTransaction'] = (tx) => {
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: { ...tx, id: crypto.randomUUID() },
    });
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: { id } });
  };

  const value: FinanceContextValue = {
    ...state,
    addCategory,
    deleteCategory,
    addTransaction,
    deleteTransaction,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
};

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider');
  return ctx;
}
