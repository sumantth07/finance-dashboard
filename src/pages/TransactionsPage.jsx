import React from 'react';
import TransactionsTable from '../components/transactions/TransactionsTable';

export default function TransactionsPage({ isDark }) {
  return (
    <div className="animate-fade-in">
      <TransactionsTable isDark={isDark} />
    </div>
  );
}
