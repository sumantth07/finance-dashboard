import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import SummaryCards from '../components/ui/SummaryCards';
import TrendsChart from '../components/charts/TrendsChart';
import CategoryChart from '../components/charts/CategoryChart';
import { formatCurrency, formatDate } from '../utils/helpers';

export default function DashboardPage({ isDark }) {
  const { transactions } = useStore();
  const recent = useMemo(() => [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8), [transactions]);

  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const title = isDark ? 'text-white' : 'text-ink-900';
  const sub = isDark ? 'text-ink-400' : 'text-ink-500';
  const rowText = isDark ? 'text-ink-300' : 'text-ink-700';
  const rowBorder = isDark ? 'border-ink-800' : 'border-ink-100';
  const rowHover = isDark ? 'hover:bg-ink-800' : 'hover:bg-ink-50';

  return (
    <div className="space-y-4 animate-fade-in">
      <SummaryCards transactions={transactions} isDark={isDark} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <TrendsChart transactions={transactions} isDark={isDark} />
        </div>
        <div>
          <CategoryChart transactions={transactions} isDark={isDark} />
        </div>
      </div>

      {/* Recent transactions */}
      <div className={`rounded-lg border ${bg}`}>
        <div className={`flex items-center justify-between px-5 py-4 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
          <div>
            <p className={`text-xs font-mono uppercase tracking-widest ${sub} mb-0.5`}>Latest</p>
            <h2 className={`text-sm font-semibold ${title}`}>Recent Transactions</h2>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className={`border-b ${isDark ? 'border-ink-800 text-ink-500' : 'border-ink-200 text-ink-400'}`}>
                <th className="px-5 py-2.5 text-left font-mono uppercase tracking-widest">Date</th>
                <th className="px-5 py-2.5 text-left font-mono uppercase tracking-widest">Description</th>
                <th className="px-5 py-2.5 text-left font-mono uppercase tracking-widest hidden sm:table-cell">Category</th>
                <th className="px-5 py-2.5 text-right font-mono uppercase tracking-widest">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(t => (
                <tr key={t.id} className={`border-b ${rowBorder} ${rowHover} transition-colors`}>
                  <td className={`px-5 py-3 font-mono ${sub} whitespace-nowrap`}>{formatDate(t.date)}</td>
                  <td className={`px-5 py-3 ${rowText} max-w-[180px] truncate`}>{t.description}</td>
                  <td className={`px-5 py-3 ${sub} hidden sm:table-cell`}>{t.category}</td>
                  <td className={`px-5 py-3 font-mono font-medium text-right whitespace-nowrap ${
                    t.type === 'income' ? isDark ? 'text-ink-100' : 'text-ink-800' : isDark ? 'text-ink-500' : 'text-ink-500'
                  }`}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
