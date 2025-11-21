export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
  type: TransactionType | 'all';
  color: string;
}

export interface Transaction {
  id: string;
  date: string; // ISO-строка
  amount: number;
  type: TransactionType;
  categoryId: string;
  description?: string;
}
