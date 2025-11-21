import React from 'react';
import { useFinance } from '../context/FinanceContext';

const CategoryList: React.FC = () => {
  const { categories, deleteCategory } = useFinance();

  if (categories.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-4 text-sm text-slate-500">
        Категории ещё не созданы.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="text-sm font-semibold mb-3">Список категорий</h3>
      <div className="space-y-2">
        {categories.map(c => (
          <div
            key={c.id}
            className="flex items-center justify-between text-sm border rounded-lg px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{ backgroundColor: c.color }}
              />
              <span className="font-medium">{c.name}</span>
              <span className="text-xs text-slate-500">
                {c.type === 'income'
                  ? 'доход'
                  : c.type === 'expense'
                  ? 'расход'
                  : 'общая'}
              </span>
            </div>
            <button
              onClick={() => deleteCategory(c.id)}
              className="text-xs text-slate-400 hover:text-rose-500"
            >
              удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
