import React from 'react';
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionTable from '../components/TransactionTable';

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <SummaryCards />
      <TransactionForm />
      <TransactionTable />
    </div>
  );
};

export default DashboardPage;
