import React from 'react';

export type PageKey = 'dashboard' | 'transactions' | 'categories' | 'stats';

interface NavBarProps {
  current: PageKey;
  onChange: (page: PageKey) => void;
}

const tabs: { key: PageKey; label: string }[] = [
  { key: 'dashboard', label: 'Дэшборд' },
  { key: 'transactions', label: 'Транзакции' },
  { key: 'categories', label: 'Категории' },
  { key: 'stats', label: 'Статистика' },
];

const NavBar: React.FC<NavBarProps> = ({ current, onChange }) => {
  return (
    <nav className="mb-4">
      <div className="inline-flex rounded-xl bg-white p-1 shadow">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`px-4 py-2 text-sm rounded-lg transition
              ${current === tab.key
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default NavBar;
