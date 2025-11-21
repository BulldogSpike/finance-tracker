import React from 'react';
import { useFinance } from '../context/FinanceContext';

const TransactionTable: React.FC = () => {
  const { transactions, categories, deleteTransaction } = useFinance();

  const getCategoryName = (id: string) => categories.find(c => c.id === id)?.name ?? 'Без категории';

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-4 text-sm text-slate-500">
        Операций не найдено...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            <th className="px-3 py-2 text-left">Дата</th>
            <th className="px-3 py-2 text-left">Описание</th>
            <th className="px-3 py-2 text-left">Категория</th>
            <th className="px-3 py-2 text-right">Сумма</th>
            <th className="px-3 py-2"></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t.id} className="border-t">
              <td className="px-3 py-2">
                {new Date(t.date).toLocaleDateString('ru-RU')}
              </td>
              <td className="px-3 py-2">{t.description ?? '—'}</td>
              <td className="px-3 py-2">{getCategoryName(t.categoryId)}</td>
              <td
                className={`px-3 py-2 text-right font-medium ${
                  t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {t.type === 'income' ? '+' : '-'}
                {t.amount.toFixed(2)} ₽
              </td>
              <td className="px-3 py-2 text-right">
                <button
                  onClick={() => deleteTransaction(t.id)}
                  className="text-xs text-slate-400 hover:text-rose-500"
                >
                  удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
