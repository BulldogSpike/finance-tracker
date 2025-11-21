import React from 'react';
import TransactionForm from '../components/TransactionForm';
import TransactionTable from '../components/TransactionTable';

const TransactionsPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold mb-2">Все транзакции</h2>
      <TransactionForm />
      <TransactionTable />
    </div>
  );
};

export default TransactionsPage;
