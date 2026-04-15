import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts';
import { groupByMonth } from '../../utils/helpers';

function CustomTooltip({ active, payload, label, isDark }) {
  if (!active || !payload?.length) return null;
  const bg = isDark ? '#18181b' : '#ffffff';
  const border = isDark ? '#3f3f46' : '#e4e4e7';
  const text = isDark ? '#fafafa' : '#09090b';
  const sub = isDark ? '#71717a' : '#71717a';
  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: '10px 14px', fontSize: 12, color: text }}>
      <p style={{ color: sub, marginBottom: 6, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: 10 }}>{label}</p>
      {payload.map((p) => (
        <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 24, marginBottom: 2 }}>
          <span style={{ color: p.color }}>{p.name}</span>
          <span style={{ fontWeight: 600 }}>${p.value?.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
        </div>
      ))}
    </div>
  );
}

export default function TrendsChart({ transactions, isDark }) {
  const data = useMemo(() => groupByMonth(transactions), [transactions]);
  const grid = isDark ? '#27272a' : '#e4e4e7';
  const axis = isDark ? '#52525b' : '#a1a1aa';
  const incomeColor = isDark ? '#e4e4e7' : '#18181b';
  const expenseColor = isDark ? '#71717a' : '#71717a';
  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const title = isDark ? 'text-white' : 'text-ink-900';
  const sub = isDark ? 'text-ink-500' : 'text-ink-400';

  return (
    <div className={`rounded-lg border ${bg} p-5`}>
      <div className="mb-4">
        <p className={`text-xs font-mono uppercase tracking-widest ${sub} mb-0.5`}>Overview</p>
        <h2 className={`text-sm font-semibold ${title}`}>Monthly Trends</h2>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={incomeColor} stopOpacity={0.2} />
              <stop offset="95%" stopColor={incomeColor} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={expenseColor} stopOpacity={0.15} />
              <stop offset="95%" stopColor={expenseColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
          <XAxis dataKey="month" tick={{ fill: axis, fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: axis, fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Legend wrapperStyle={{ fontSize: 11, fontFamily: 'DM Mono', paddingTop: 8 }} />
          <Area type="monotone" dataKey="income" name="Income" stroke={incomeColor} strokeWidth={1.5} fill="url(#incomeGrad)" dot={false} />
          <Area type="monotone" dataKey="expense" name="Expense" stroke={expenseColor} strokeWidth={1.5} fill="url(#expenseGrad)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
