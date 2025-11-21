import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { type TransactionType } from '../types';

const TransactionForm: React.FC = () => {
  const { categories, addTransaction } = useFinance();
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(amount.replace(',', '.'));
    if (!parsed || !categoryId) return;

    addTransaction({
      amount: parsed,
      categoryId,
      date,
      type,
      description: description.trim() || undefined,
    });

    setAmount('');
    setDescription('');
  };

  const filteredCategories = categories.filter(c => c.type === type || c.type === 'all');

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-xl shadow p-4 mb-4 grid gap-3 md:grid-cols-4 md:items-end"
    >
      <div className="flex flex-col">
        <label className="text-xs text-slate-500 mb-1">Тип</label>
        <select
          value={type}
          onChange={e => setType(e.target.value as TransactionType)}
          className="border rounded-lg px-2 py-1 text-sm"
        >
          <option value="income">Доход</option>
          <option value="expense">Расход</option>
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-xs text-slate-500 mb-1">Сумма</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          className="border rounded-lg px-2 py-1 text-sm"
          placeholder="0.00"
          required
        />
      </div>

      <div className="flex flex-col">
        <label className="text-xs text-slate-500 mb-1">Дата</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="border rounded-lg px-2 py-1 text-sm"
          required
        />
      </div>

      <div className="flex flex-col">
        <label className="text-xs text-slate-500 mb-1">Категория</label>
        <select
          value={categoryId}
          onChange={e => setCategoryId(e.target.value)}
          className="border rounded-lg px-2 py-1 text-sm"
          required
        >
          <option value="">Выберите категорию</option>
          {filteredCategories.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col md:col-span-3">
        <label className="text-xs text-slate-500 mb-1">Описание (необязательно)</label>
        <input
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="border rounded-lg px-2 py-1 text-sm"
          placeholder="Комментарий к операции"
        />
      </div>

      <div className="md:col-span-1">
        <button
          type="submit"
          className="w-full bg-slate-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-slate-800 transition"
        >
          Добавить
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
