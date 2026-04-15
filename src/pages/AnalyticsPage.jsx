import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { groupByMonth, groupByCategory, formatCurrency } from '../utils/helpers';

function CustomTooltip({ active, payload, label, isDark }) {
  if (!active || !payload?.length) return null;
  const bg = isDark ? '#18181b' : '#ffffff';
  const border = isDark ? '#3f3f46' : '#e4e4e7';
  const text = isDark ? '#fafafa' : '#09090b';
  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: '8px 12px', fontSize: 12, color: text }}>
      <p style={{ marginBottom: 4, opacity: 0.6, fontSize: 10, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</p>
      {payload.map(p => (
        <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span style={{ color: p.fill }}>{p.name}</span>
          <span style={{ fontWeight: 600 }}>{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage({ isDark }) {
  const { transactions } = useStore();
  const monthly = useMemo(() => groupByMonth(transactions), [transactions]);
  const byCategory = useMemo(() => groupByCategory(transactions), [transactions]);

  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const title = isDark ? 'text-white' : 'text-ink-900';
  const sub = isDark ? 'text-ink-400' : 'text-ink-500';
  const grid = isDark ? '#27272a' : '#e4e4e7';
  const axis = isDark ? '#52525b' : '#a1a1aa';
  const incomeBar = isDark ? '#e4e4e7' : '#27272a';
  const expenseBar = isDark ? '#52525b' : '#a1a1aa';
  const rowText = isDark ? 'text-ink-300' : 'text-ink-700';
  const rowBorder = isDark ? 'border-ink-800' : 'border-ink-100';

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Income vs Expense Bar Chart */}
      <div className={`rounded-lg border ${bg} p-5`}>
        <div className="mb-4">
          <p className={`text-xs font-mono uppercase tracking-widest ${sub} mb-0.5`}>Comparison</p>
          <h2 className={`text-sm font-semibold ${title}`}>Income vs Expenses by Month</h2>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthly} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: axis, fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: axis, fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip isDark={isDark} />} />
            <Bar dataKey="income" name="Income" fill={incomeBar} radius={[2, 2, 0, 0]} maxBarSize={24} />
            <Bar dataKey="expense" name="Expense" fill={expenseBar} radius={[2, 2, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { label: 'Total Income', value: formatCurrency(totalIncome), note: 'All time' },
          { label: 'Total Expenses', value: formatCurrency(totalExpense), note: 'All time' },
          { label: 'Net Savings', value: formatCurrency(totalIncome - totalExpense), note: totalIncome > 0 ? `${((totalIncome - totalExpense)/totalIncome*100).toFixed(1)}% rate` : '—' },
        ].map(({ label, value, note }) => (
          <div key={label} className={`rounded-lg border ${bg} px-5 py-4`}>
            <p className={`text-xs font-mono uppercase tracking-widest ${sub} mb-1`}>{label}</p>
            <p className={`text-xl font-display font-semibold ${title}`}>{value}</p>
            <p className={`text-xs ${sub} mt-1`}>{note}</p>
          </div>
        ))}
      </div>

      {/* Category table */}
      <div className={`rounded-lg border ${bg}`}>
        <div className={`px-5 py-4 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
          <p className={`text-xs font-mono uppercase tracking-widest ${sub} mb-0.5`}>Detail</p>
          <h2 className={`text-sm font-semibold ${title}`}>Expenses by Category</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className={`border-b ${isDark ? 'border-ink-800 text-ink-500' : 'border-ink-200 text-ink-400'}`}>
                <th className="px-5 py-2.5 text-left font-mono uppercase tracking-widest">Category</th>
                <th className="px-5 py-2.5 text-right font-mono uppercase tracking-widest">Amount</th>
                <th className="px-5 py-2.5 text-right font-mono uppercase tracking-widest">% of Total</th>
                <th className="px-5 py-2.5 text-left font-mono uppercase tracking-widest w-40">Bar</th>
              </tr>
            </thead>
            <tbody>
              {byCategory.map((row, i) => {
                const pct = totalExpense > 0 ? (row.value / totalExpense * 100) : 0;
                return (
                  <tr key={row.name} className={`border-b ${rowBorder} last:border-0`}>
                    <td className={`px-5 py-3 ${rowText}`}>{row.name}</td>
                    <td className={`px-5 py-3 font-mono text-right ${rowText}`}>{formatCurrency(row.value)}</td>
                    <td className={`px-5 py-3 font-mono text-right ${sub}`}>{pct.toFixed(1)}%</td>
                    <td className="px-5 py-3">
                      <div className={`h-1.5 rounded-full ${isDark ? 'bg-ink-800' : 'bg-ink-100'} overflow-hidden`}>
                        <div
                          className={`h-full rounded-full transition-all duration-700`}
                          style={{
                            width: `${pct}%`,
                            background: isDark ? `rgba(255,255,255,${0.9 - i * 0.1})` : `rgba(9,9,11,${0.9 - i * 0.08})`,
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
