import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full grow flex flex-col bg-slate-100 text-slate-900 overflow-x-hidden">
      <header className="bg-slate-900 text-white py-4">
        <div className="w-full px-4 lg:px-8 flex items-center justify-between">
          <h1 className="text-xl font-semibold">FinanceTracker by D. Erin</h1>
          <span className="text-xs text-slate-300">
            Учёт доходов и расходов, категории, статистика
          </span>
        </div>
      </header>

      <main className="flex-1 w-full px-4 lg:px-8 py-6">
        {children}
      </main>

      <footer className="border-t bg-white text-xs text-slate-500 py-3">
        <div className="w-full px-4 lg:px-8 flex justify-between">
          <span>{new Date().getFullYear()} FinanceTracker</span>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
