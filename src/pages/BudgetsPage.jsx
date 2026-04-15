import React, { useMemo, useState } from 'react';
import { useStore } from '../store/useStore';
import { getCurrentMonthSpending, formatCurrency } from '../utils/helpers';
import { CATEGORIES } from '../data/sampleData';

function BudgetRow({ category, budget, spent, isDark, onEdit, isAdmin }) {
  const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const over = spent > budget && budget > 0;
  const sub = isDark ? 'text-ink-400' : 'text-ink-500';
  const text = isDark ? 'text-white' : 'text-ink-900';
  const border = isDark ? 'border-ink-800' : 'border-ink-200';
  const trackBg = isDark ? 'bg-ink-800' : 'bg-ink-100';
  const barColor = over ? 'bg-red-500' : isDark ? 'bg-ink-300' : 'bg-ink-700';

  return (
    <div className={`border-b ${border} px-5 py-4`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`text-sm ${text}`}>{category}</span>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-mono ${over ? 'text-red-500' : sub}`}>
            {formatCurrency(spent)} / {budget > 0 ? formatCurrency(budget) : 'No limit'}
          </span>
          {isAdmin && (
            <button onClick={() => onEdit(category, budget)} className={`text-xs font-mono ${sub} hover:text-blue-400 transition-colors`}>
              Edit
            </button>
          )}
        </div>
      </div>
      {budget > 0 && (
        <div className={`h-1.5 rounded-full ${trackBg} overflow-hidden`}>
          <div
            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
      {over && (
        <p className="text-xs text-red-500 mt-1">Over budget by {formatCurrency(spent - budget)}</p>
      )}
    </div>
  );
}

function EditBudgetModal({ category, current, isDark, onSave, onClose }) {
  const [val, setVal] = useState(current || '');
  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const inputClass = isDark ? 'bg-ink-800 border-ink-700 text-ink-200 focus:border-ink-400' : 'bg-white border-ink-300 text-ink-800 focus:border-ink-600';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)' }}>
      <div className={`rounded-lg border ${bg} w-full max-w-xs mx-4 shadow-2xl animate-slide-up`}>
        <div className={`px-5 py-4 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
          <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-ink-900'}`}>Budget: {category}</h3>
        </div>
        <div className="px-5 py-4">
          <label className={`block text-xs font-mono uppercase tracking-wide mb-1 ${isDark ? 'text-ink-400' : 'text-ink-500'}`}>Monthly Limit ($)</label>
          <input
            type="number"
            value={val}
            onChange={e => setVal(e.target.value)}
            className={`w-full border rounded px-3 py-2 text-sm outline-none transition-colors ${inputClass}`}
          />
        </div>
        <div className={`px-5 py-3 border-t ${isDark ? 'border-ink-800' : 'border-ink-200'} flex gap-2 justify-end`}>
          <button onClick={onClose} className={`px-4 py-2 rounded border text-xs font-mono ${isDark ? 'border-ink-700 text-ink-400' : 'border-ink-200 text-ink-500'}`}>Cancel</button>
          <button onClick={() => { onSave(category, parseFloat(val) || 0); onClose(); }}
            className={`px-4 py-2 rounded text-xs font-mono ${isDark ? 'bg-white text-ink-950' : 'bg-ink-900 text-white'}`}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BudgetsPage({ isDark }) {
  const { transactions, budgets, setBudget, role } = useStore();
  const [editing, setEditing] = useState(null);
  const spending = useMemo(() => getCurrentMonthSpending(transactions), [transactions]);

  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const title = isDark ? 'text-white' : 'text-ink-900';
  const sub = isDark ? 'text-ink-400' : 'text-ink-500';

  const alerts = CATEGORIES.filter(c => budgets[c] > 0 && (spending[c] || 0) > budgets[c]);

  return (
    <div className="space-y-4 animate-fade-in">
      {alerts.length > 0 && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/5 px-4 py-3">
          <p className="text-xs font-semibold text-red-500 mb-1">Budget Alerts</p>
          {alerts.map(c => (
            <p key={c} className="text-xs text-red-400">
              {c}: {formatCurrency(spending[c] || 0)} spent vs {formatCurrency(budgets[c])} limit
            </p>
          ))}
        </div>
      )}

      <div className={`rounded-lg border ${bg}`}>
        <div className={`px-5 py-4 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
          <p className={`text-xs font-mono uppercase tracking-widest ${sub} mb-0.5`}>Current Month</p>
          <h2 className={`text-sm font-semibold ${title}`}>Budget Tracker</h2>
          {role !== 'admin' && (
            <p className={`text-xs ${sub} mt-1`}>Switch to Admin to edit budgets.</p>
          )}
        </div>
        {CATEGORIES.filter(c => !['Salary','Freelance','Investment'].includes(c)).map(c => (
          <BudgetRow
            key={c}
            category={c}
            budget={budgets[c] || 0}
            spent={spending[c] || 0}
            isDark={isDark}
            onEdit={(cat, val) => setEditing({ category: cat, current: val })}
            isAdmin={role === 'admin'}
          />
        ))}
      </div>

      {editing && (
        <EditBudgetModal
          category={editing.category}
          current={editing.current}
          isDark={isDark}
          onSave={setBudget}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
