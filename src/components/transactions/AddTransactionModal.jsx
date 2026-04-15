import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { generateId } from '../../utils/helpers';
import { CATEGORIES } from '../../data/sampleData';

export default function AddTransactionModal({ isDark, onClose }) {
  const { addTransaction } = useStore();
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    category: 'Other',
    type: 'expense',
    amount: '',
  });
  const [error, setError] = useState('');

  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const overlay = 'fixed inset-0 z-50 flex items-center justify-center';
  const inputClass = isDark
    ? 'bg-ink-800 border-ink-700 text-ink-200 placeholder-ink-500 focus:border-ink-400'
    : 'bg-white border-ink-300 text-ink-800 placeholder-ink-400 focus:border-ink-600';
  const label = isDark ? 'text-ink-400' : 'text-ink-500';
  const title = isDark ? 'text-white' : 'text-ink-900';

  const handleSubmit = () => {
    if (!form.description.trim()) return setError('Description is required.');
    const amt = parseFloat(form.amount);
    if (!amt || amt <= 0) return setError('Enter a valid positive amount.');
    addTransaction({ ...form, id: generateId(), amount: amt });
    onClose();
  };

  return (
    <div className={overlay} style={{ background: 'rgba(0,0,0,0.6)' }}>
      <div className={`rounded-lg border ${bg} w-full max-w-sm mx-4 shadow-2xl animate-slide-up`}>
        <div className={`flex items-center justify-between px-5 py-4 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
          <h3 className={`text-sm font-semibold ${title}`}>Add Transaction</h3>
          <button onClick={onClose} className={`text-sm ${isDark ? 'text-ink-500 hover:text-ink-200' : 'text-ink-400 hover:text-ink-700'}`}>✕</button>
        </div>
        <div className="px-5 py-4 space-y-3">
          {error && <p className="text-xs text-red-500 bg-red-500/10 rounded px-3 py-2">{error}</p>}
          {[
            { key: 'date', label: 'Date', type: 'date' },
            { key: 'description', label: 'Description', type: 'text', placeholder: 'e.g. Grocery Store' },
            { key: 'amount', label: 'Amount', type: 'number', placeholder: '0.00' },
          ].map(({ key, label: lbl, type, placeholder }) => (
            <div key={key}>
              <label className={`block text-xs font-mono uppercase tracking-wide ${label} mb-1`}>{lbl}</label>
              <input
                type={type}
                value={form[key]}
                onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setError(''); }}
                placeholder={placeholder}
                className={`w-full border rounded px-3 py-2 text-sm outline-none transition-colors ${inputClass}`}
              />
            </div>
          ))}
          <div>
            <label className={`block text-xs font-mono uppercase tracking-wide ${label} mb-1`}>Category</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              className={`w-full border rounded px-3 py-2 text-sm outline-none transition-colors ${inputClass}`}
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className={`block text-xs font-mono uppercase tracking-wide ${label} mb-1`}>Type</label>
            <div className="flex gap-2">
              {['expense', 'income'].map(t => (
                <button
                  key={t}
                  onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`flex-1 py-2 rounded border text-xs font-mono uppercase tracking-wide transition-all ${
                    form.type === t
                      ? isDark ? 'bg-white text-ink-950 border-white' : 'bg-ink-900 text-white border-ink-900'
                      : isDark ? 'bg-ink-800 text-ink-400 border-ink-700 hover:border-ink-500' : 'bg-ink-50 text-ink-500 border-ink-200 hover:border-ink-400'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={`px-5 py-3 border-t ${isDark ? 'border-ink-800' : 'border-ink-200'} flex gap-2 justify-end`}>
          <button onClick={onClose} className={`px-4 py-2 rounded border text-xs font-mono ${isDark ? 'border-ink-700 text-ink-400 hover:text-ink-200' : 'border-ink-200 text-ink-500 hover:text-ink-700'}`}>
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className={`px-4 py-2 rounded text-xs font-mono transition-colors ${isDark ? 'bg-white text-ink-950 hover:bg-ink-100' : 'bg-ink-900 text-white hover:bg-ink-700'}`}
          >
            Add Transaction
          </button>
        </div>
      </div>
    </div>
  );
}
