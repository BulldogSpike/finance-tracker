import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { type TransactionType } from '../types';

const CategoryForm: React.FC = () => {
  const { addCategory } = useFinance();
  const [name, setName] = useState('');
  const [type, setType] = useState<TransactionType | 'all'>('expense');
  const [color, setColor] = useState('#64748b');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCategory({ name: name.trim(), type, color });
    setName('');
  };

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-xl shadow p-4 mb-4 grid gap-3 md:grid-cols-4 md:items-end"
    >
      <div className="flex flex-col">
        <label className="text-xs text-slate-500 mb-1">Название категории</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          className="border rounded-lg px-2 py-1 text-sm"
          placeholder="Например, Одежда"
          required
        />
      </div>
      <div className="flex flex-col">
        <label className="text-xs text-slate-500 mb-1">Тип</label>
        <select
          value={type}
          onChange={e => setType(e.target.value as any)}
          className="border rounded-lg px-2 py-1 text-sm"
        >
          <option value="income">Доход</option>
          <option value="expense">Расход</option>
          <option value="all">Общая</option>
        </select>
      </div>
      <div className="flex flex-col">
        <label className="text-xs text-slate-500 mb-1">Цвет</label>
        <input
          type="color"
          value={color}
          onChange={e => setColor(e.target.value)}
          className="border rounded-lg px-2 py-1 h-9 text-sm"
        />
      </div>
      <div>
        <button
          type="submit"
          className="w-full bg-slate-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-slate-800 transition"
        >
          Добавить категорию
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;
