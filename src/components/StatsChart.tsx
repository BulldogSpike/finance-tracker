import React from 'react';
import { useFinance } from '../context/FinanceContext';

interface MonthlyStat {
  key: string;        
  monthLabel: string; 
  income: number;
  expense: number;
}

const StatsChart: React.FC = () => {
  const { transactions } = useFinance();

  const statsMap = new Map<string, MonthlyStat>();

  for (const t of transactions) {
    const d = new Date(t.date);
    if (isNaN(d.getTime())) continue;

    const key = d.toISOString().slice(0, 7); 
    const monthLabel = d.toLocaleDateString('ru-RU', {
      month: 'short',
      year: '2-digit',
    });

    if (!statsMap.has(key)) {
      statsMap.set(key, {
        key,
        monthLabel,
        income: 0,
        expense: 0,
      });
    }

    const stat = statsMap.get(key)!;
    const amount = Number(t.amount) || 0;

    if (t.type === 'income') stat.income += amount;
    if (t.type === 'expense') stat.expense += amount;
  }

  const data = Array.from(statsMap.values())
    .sort((a, b) => a.key.localeCompare(b.key))
    .slice(-6); // последние 6 месяцев

  const maxValue = data.reduce((max, item) => {
    return Math.max(max, item.income, item.expense);
  }, 0);

  // eсли нет данных или все суммы = 0
  if (data.length === 0 || maxValue <= 0) {
    return (
      <div className="bg-white rounded-xl shadow p-4 text-sm text-slate-500">
        Для отображения статистики добавьте несколько операций с ненулевой суммой
        (доходы и расходы в разные месяцы).
      </div>
    );
  }

  const chartMaxBarHeight = 160; // высота столбиков в пикселях

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="text-sm font-semibold mb-3">Доходы и расходы по месяцам</h3>

      <div className="flex items-end gap-4 h-[200px]">
        {data.map((m) => {
          const incomeHeight = (m.income / maxValue) * chartMaxBarHeight;
          const expenseHeight = (m.expense / maxValue) * chartMaxBarHeight;

          return (
            <div
              key={m.key}
              className="flex-1 flex flex-col items-center justify-end gap-1"
            >
              {/* Контейнер для двух столбиков */}
              <div className="flex items-end gap-2 w-full justify-center">
                {/* Доход */}
                <div
                  className="w-6 rounded-t-md bg-emerald-400 shadow-sm"
                  style={{ height: `${incomeHeight}px` }}
                  title={`Доход: ${m.income.toFixed(2)} ₽`}
                />

                {/* Расход */}
                <div
                  className="w-6 rounded-t-md bg-rose-400 shadow-sm"
                  style={{ height: `${expenseHeight}px` }}
                  title={`Расход: ${m.expense.toFixed(2)} ₽`}
                />
              </div>

              {/* Название месяца */}
              <div className="text-[10px] text-slate-500 text-center">
                {m.monthLabel}
              </div>

              {/* Подпись с числами */}
              <div className="text-[10px] text-slate-400 text-center">
                +{m.income.toFixed(0)} / -{m.expense.toFixed(0)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Легенда */}
      <div className="mt-3 flex justify-center gap-4 text-[11px] text-slate-500">
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-emerald-400" /> Доходы
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-rose-400" /> Расходы
        </div>
      </div>
    </div>
  );
};

export default StatsChart;
