import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { groupByCategory, formatCurrency } from '../../utils/helpers';

const GRAYS = ['#fafafa','#d4d4d8','#a1a1aa','#71717a','#52525b','#3f3f46','#27272a','#18181b'];
const GRAYS_LIGHT = ['#09090b','#18181b','#27272a','#3f3f46','#52525b','#71717a','#a1a1aa','#d4d4d8'];

function CustomTooltip({ active, payload, isDark }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0].payload;
  const bg = isDark ? '#18181b' : '#ffffff';
  const border = isDark ? '#3f3f46' : '#e4e4e7';
  const text = isDark ? '#fafafa' : '#09090b';
  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: '8px 12px', fontSize: 12, color: text }}>
      <p style={{ fontWeight: 600 }}>{name}</p>
      <p>{formatCurrency(value)}</p>
    </div>
  );
}

export default function CategoryChart({ transactions, isDark }) {
  const data = useMemo(() => groupByCategory(transactions).slice(0, 8), [transactions]);
  const colors = isDark ? GRAYS : GRAYS_LIGHT;
  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const title = isDark ? 'text-white' : 'text-ink-900';
  const sub = isDark ? 'text-ink-500' : 'text-ink-400';
  const listText = isDark ? 'text-ink-300' : 'text-ink-700';
  const listSub = isDark ? 'text-ink-500' : 'text-ink-400';
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className={`rounded-lg border ${bg} p-5`}>
      <div className="mb-4">
        <p className={`text-xs font-mono uppercase tracking-widest ${sub} mb-0.5`}>Breakdown</p>
        <h2 className={`text-sm font-semibold ${title}`}>Expense by Category</h2>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <ResponsiveContainer width={180} height={180}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={52} outerRadius={80}
              dataKey="value" strokeWidth={0}>
              {data.map((_, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip isDark={isDark} />} />
          </PieChart>
        </ResponsiveContainer>
        <ul className="flex-1 space-y-1.5 w-full min-w-0">
          {data.slice(0, 6).map((d, i) => (
            <li key={d.name} className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: colors[i % colors.length] }} />
              <span className={`text-xs truncate flex-1 ${listText}`}>{d.name}</span>
              <span className={`text-xs font-mono shrink-0 ${listSub}`}>
                {total > 0 ? Math.round(d.value / total * 100) : 0}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
