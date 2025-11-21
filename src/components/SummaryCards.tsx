import React from 'react';
import { useFinance } from '../context/FinanceContext';

const SummaryCards: React.FC = () => {
  const { transactions } = useFinance();

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="grid gap-4 md:grid-cols-3 mb-4">
      <div className="bg-white rounded-xl shadow p-4">
        <p className="text-xs text-slate-500 mb-1">Доходы</p>
        <p className="text-2xl font-semibold text-emerald-600">{totalIncome.toFixed(2)} ₽</p>
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <p className="text-xs text-slate-500 mb-1">Расходы</p>
        <p className="text-2xl font-semibold text-rose-600">{totalExpense.toFixed(2)} ₽</p>
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <p className="text-xs text-slate-500 mb-1">Баланс</p>
        <p className={`text-2xl font-semibold ${balance >= 0 ? 'text-slate-900' : 'text-rose-600'}`}>
          {balance.toFixed(2)} ₽
        </p>
      </div>
    </div>
  );
};

export default SummaryCards;
