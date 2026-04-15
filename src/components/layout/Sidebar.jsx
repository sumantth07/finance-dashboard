import React from 'react';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: GridIcon },
  { id: 'transactions', label: 'Transactions', icon: ListIcon },
  { id: 'analytics', label: 'Analytics', icon: ChartIcon },
  { id: 'budgets', label: 'Budgets', icon: WalletIcon },
];

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  );
}
function ListIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/><circle cx="3" cy="6" r="1.5" fill="currentColor"/>
      <circle cx="3" cy="12" r="1.5" fill="currentColor"/><circle cx="3" cy="18" r="1.5" fill="currentColor"/>
    </svg>
  );
}
function ChartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  );
}
function WalletIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
      <circle cx="18" cy="15" r="1" fill="currentColor"/>
    </svg>
  );
}

export default function Sidebar({ activePage, setActivePage, isDark }) {
  const base = isDark
    ? 'bg-ink-950 border-ink-800 text-ink-400'
    : 'bg-white border-ink-200 text-ink-500';
  const activeClass = isDark
    ? 'bg-ink-800 text-white'
    : 'bg-ink-100 text-ink-900';
  const hoverClass = isDark
    ? 'hover:bg-ink-900 hover:text-ink-200'
    : 'hover:bg-ink-50 hover:text-ink-700';

  return (
    <aside className={`hidden md:flex flex-col w-56 border-r shrink-0 ${base}`} style={{ minHeight: '100vh' }}>
      <div className={`flex items-center gap-2.5 px-5 py-5 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
        <div className={`w-7 h-7 flex items-center justify-center rounded ${isDark ? 'bg-white' : 'bg-ink-900'}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill={isDark ? '#09090b' : 'white'}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <span className={`font-display text-sm font-semibold tracking-tight ${isDark ? 'text-white' : 'text-ink-900'}`}>
          Ledger
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p className={`px-3 py-1.5 text-xs font-mono uppercase tracking-widest opacity-50 ${isDark ? 'text-ink-400' : 'text-ink-500'}`}>
          Menu
        </p>
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActivePage(id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-all duration-150 ${
              activePage === id ? activeClass : `${hoverClass} transition-colors`
            }`}
          >
            <Icon />
            {label}
          </button>
        ))}
      </nav>

      <div className={`px-3 py-4 border-t ${isDark ? 'border-ink-800 text-ink-500' : 'border-ink-200 text-ink-400'}`}>
        <p className="text-xs font-mono px-3 pb-1 uppercase tracking-widest opacity-50">v1.0.0</p>
      </div>
    </aside>
  );
}
