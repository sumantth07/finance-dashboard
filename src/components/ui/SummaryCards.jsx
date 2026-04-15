import React, { useMemo } from 'react';
import { formatCurrency, computeSummary } from '../../utils/helpers';

function TrendIcon({ up }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      {up
        ? <polyline points="18 15 12 9 6 15"/>
        : <polyline points="6 9 12 15 18 9"/>}
    </svg>
  );
}

function Card({ label, value, sub, trend, isDark }) {
  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const labelColor = isDark ? 'text-ink-400' : 'text-ink-500';
  const valueColor = isDark ? 'text-white' : 'text-ink-900';
  const subColor = isDark ? 'text-ink-500' : 'text-ink-400';

  return (
    <div className={`rounded-lg border ${bg} px-5 py-4 flex flex-col gap-2 animate-slide-up`}>
      <p className={`text-xs font-mono uppercase tracking-widest ${labelColor}`}>{label}</p>
      <p className={`text-2xl font-display font-semibold tracking-tight ${valueColor}`}>{value}</p>
      {sub && (
        <div className={`flex items-center gap-1 text-xs ${subColor}`}>
          {trend !== undefined && (
            <span className={trend >= 0 ? 'text-emerald-500' : 'text-red-500'}>
              <TrendIcon up={trend >= 0} />
            </span>
          )}
          <span>{sub}</span>
        </div>
      )}
    </div>
  );
}

export default function SummaryCards({ transactions, isDark }) {
  const { income, expense, balance } = useMemo(() => computeSummary(transactions), [transactions]);
  const savings = income > 0 ? ((income - expense) / income * 100).toFixed(1) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <Card label="Net Balance" value={formatCurrency(balance)} sub={`${savings}% savings rate`} trend={balance >= 0 ? 1 : -1} isDark={isDark} />
      <Card label="Total Income" value={formatCurrency(income)} sub={`${transactions.filter(t=>t.type==='income').length} transactions`} trend={1} isDark={isDark} />
      <Card label="Total Expenses" value={formatCurrency(expense)} sub={`${transactions.filter(t=>t.type==='expense').length} transactions`} trend={-1} isDark={isDark} />
      <Card label="Transactions" value={transactions.length.toLocaleString()} sub="All records" isDark={isDark} />
    </div>
  );
}
