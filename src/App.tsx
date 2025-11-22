import React, { useState } from 'react';
import Layout from './components/Layout';
import NavBar,{ type PageKey }  from './components/NavBar';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import StatsPage from './pages/StatsPage';
import CategoriesPage from './pages/CategoriesPage';

const App: React.FC = () => {
  const [page, setPage] = useState<PageKey>('dashboard');

  return (
    <div className='flex grow'>
      <Layout>
        <NavBar current={page} onChange={setPage} />
        {page === 'dashboard' && <DashboardPage />}
        {page === 'transactions' && <TransactionsPage />}
        {page === 'categories' && <CategoriesPage />}
        {page === 'stats' && <StatsPage />}
      </Layout>
    </div>

  );
};

export default App;
