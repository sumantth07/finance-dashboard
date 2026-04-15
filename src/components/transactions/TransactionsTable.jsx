import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { useTransactionFilter, usePagination } from '../../hooks/useTransactions';
import { formatCurrency, formatDate, exportToCSV } from '../../utils/helpers';
import { CATEGORIES } from '../../data/sampleData';
import AddTransactionModal from './AddTransactionModal';
import CSVImport from './CSVImport';

function SortIcon({ field, sortField, sortDir }) {
  const active = field === sortField;
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
      className={`ml-1 inline-block ${active ? 'opacity-100' : 'opacity-30'}`}>
      {active && sortDir === 'asc'
        ? <polyline points="18 15 12 9 6 15"/>
        : <polyline points="6 9 12 15 18 9"/>}
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  );
}

export default function TransactionsTable({ isDark }) {
  const { transactions, role, removeTransaction } = useStore();
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);

  const {
    search, setSearch, filterType, setFilterType,
    filterCategory, setFilterCategory,
    sortField, sortDir, handleSort, filtered,
  } = useTransactionFilter(transactions);

  const { page, setPage, totalPages, paged } = usePagination(filtered, 20);

  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const text = isDark ? 'text-white' : 'text-ink-900';
  const sub = isDark ? 'text-ink-400' : 'text-ink-500';
  const inputBg = isDark ? 'bg-ink-800 border-ink-700 text-ink-200 placeholder-ink-500 focus:border-ink-500' : 'bg-white border-ink-300 text-ink-800 placeholder-ink-400 focus:border-ink-500';
  const btnBase = isDark ? 'bg-ink-800 hover:bg-ink-700 border-ink-700 text-ink-300' : 'bg-ink-50 hover:bg-ink-100 border-ink-200 text-ink-600';
  const rowHover = isDark ? 'hover:bg-ink-800' : 'hover:bg-ink-50';
  const rowBorder = isDark ? 'border-ink-800' : 'border-ink-100';
  const head = isDark ? 'text-ink-400 border-ink-800' : 'text-ink-500 border-ink-200';

  return (
    <div className={`rounded-lg border ${bg} flex flex-col`}>
      {/* Toolbar */}
      <div className={`flex flex-wrap gap-2 px-4 py-3 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
        <div className={`flex items-center gap-2 border rounded px-2.5 py-1.5 flex-1 min-w-0 max-w-xs ${inputBg}`}>
          <SearchIcon />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="bg-transparent text-xs flex-1 outline-none min-w-0"
          />
        </div>
        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
          className={`border rounded px-2.5 py-1.5 text-xs outline-none ${inputBg}`}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
          className={`border rounded px-2.5 py-1.5 text-xs outline-none ${inputBg}`}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div className="flex gap-1.5 ml-auto">
          <button
            onClick={() => exportToCSV(filtered)}
            className={`border rounded px-3 py-1.5 text-xs font-mono ${btnBase} transition-colors`}
          >
            Export CSV
          </button>
          {role === 'admin' && (
            <>
              <button
                onClick={() => setShowImport(true)}
                className={`border rounded px-3 py-1.5 text-xs font-mono ${btnBase} transition-colors`}
              >
                Import
              </button>
              <button
                onClick={() => setShowAdd(true)}
                className={`rounded px-3 py-1.5 text-xs font-mono transition-colors ${isDark ? 'bg-white text-ink-950 hover:bg-ink-100' : 'bg-ink-900 text-white hover:bg-ink-700'}`}
              >
                + Add
              </button>
            </>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className={`border-b ${head}`}>
              {[['date','Date'],['description','Description'],['category','Category'],['type','Type'],['amount','Amount']].map(([f,l]) => (
                <th
                  key={f}
                  onClick={() => handleSort(f)}
                  className={`px-4 py-2.5 text-left font-mono uppercase tracking-widest text-xs cursor-pointer select-none whitespace-nowrap ${isDark ? 'hover:text-ink-200' : 'hover:text-ink-700'} transition-colors`}
                >
                  {l}<SortIcon field={f} sortField={sortField} sortDir={sortDir} />
                </th>
              ))}
              {role === 'admin' && <th className={`px-4 py-2.5 text-left font-mono uppercase tracking-widest text-xs`}></th>}
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr><td colSpan={6} className={`px-4 py-12 text-center text-sm ${sub}`}>No transactions found</td></tr>
            )}
            {paged.map(t => (
              <tr key={t.id} className={`border-b ${rowBorder} ${rowHover} transition-colors`}>
                <td className={`px-4 py-3 font-mono ${sub} whitespace-nowrap`}>{formatDate(t.date)}</td>
                <td className={`px-4 py-3 ${text} max-w-[200px] truncate`}>{t.description}</td>
                <td className={`px-4 py-3 ${sub} whitespace-nowrap`}>{t.category}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className={`px-1.5 py-0.5 rounded text-xs font-mono uppercase tracking-wide ${
                    t.type === 'income'
                      ? isDark ? 'bg-ink-700 text-ink-200' : 'bg-ink-100 text-ink-700'
                      : isDark ? 'bg-ink-800 text-ink-400' : 'bg-ink-50 text-ink-500'
                  }`}>
                    {t.type}
                  </span>
                </td>
                <td className={`px-4 py-3 font-mono font-medium whitespace-nowrap ${
                  t.type === 'income'
                    ? isDark ? 'text-ink-100' : 'text-ink-800'
                    : isDark ? 'text-ink-400' : 'text-ink-600'
                }`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                </td>
                {role === 'admin' && (
                  <td className="px-4 py-3">
                    <button
                      onClick={() => removeTransaction(t.id)}
                      className={`text-xs font-mono ${sub} hover:text-red-500 transition-colors`}
                    >
                      Del
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className={`flex items-center justify-between px-4 py-3 border-t ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
        <p className={`text-xs font-mono ${sub}`}>
          {filtered.length} record{filtered.length !== 1 ? 's' : ''} — page {page} of {totalPages}
        </p>
        <div className="flex gap-1">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
            className={`px-2 py-1 rounded border text-xs font-mono ${btnBase} disabled:opacity-40 transition-colors`}>Prev</button>
          <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
            className={`px-2 py-1 rounded border text-xs font-mono ${btnBase} disabled:opacity-40 transition-colors`}>Next</button>
        </div>
      </div>

      {showAdd && <AddTransactionModal isDark={isDark} onClose={() => setShowAdd(false)} />}
      {showImport && <CSVImport isDark={isDark} onClose={() => setShowImport(false)} />}
    </div>
  );
}
