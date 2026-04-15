import React, { useState } from 'react';
import { useStore } from '../../store/useStore';

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/>
      <line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      <line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
    </svg>
  );
}

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  analytics: 'Analytics',
  budgets: 'Budgets',
};

export default function Header({ activePage, setActivePage, isDark }) {
  const { role, toggleRole, toggleTheme, notifications, clearTransactions } = useStore();
  const [showNotifs, setShowNotifs] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const border = isDark ? 'border-ink-800' : 'border-ink-200';
  const bg = isDark ? 'bg-ink-950' : 'bg-white';
  const text = isDark ? 'text-white' : 'text-ink-900';
  const sub = isDark ? 'text-ink-400' : 'text-ink-500';
  const btn = isDark
    ? 'bg-ink-900 hover:bg-ink-800 text-ink-300 border-ink-700'
    : 'bg-ink-50 hover:bg-ink-100 text-ink-600 border-ink-200';

  return (
    <header className={`${bg} border-b ${border} px-4 md:px-6 py-3 flex items-center justify-between gap-4 sticky top-0 z-30`}>
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          className={`md:hidden p-1.5 rounded ${btn} border`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <MenuIcon />
        </button>
        <div>
          <h1 className={`text-sm font-semibold ${text}`}>{PAGE_TITLES[activePage]}</h1>
          <p className={`text-xs ${sub} hidden md:block`}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {mobileOpen && (
        <div className={`absolute top-full left-0 right-0 ${bg} border-b ${border} md:hidden z-40`}>
          {Object.entries(PAGE_TITLES).map(([id, label]) => (
            <button
              key={id}
              onClick={() => { setActivePage(id); setMobileOpen(false); }}
              className={`w-full text-left px-4 py-3 text-sm ${activePage === id ? text + ' font-semibold' : sub} ${isDark ? 'hover:bg-ink-900' : 'hover:bg-ink-50'}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        {/* Role badge */}
        <button
          onClick={toggleRole}
          className={`px-2.5 py-1 rounded border text-xs font-mono uppercase tracking-wide transition-all ${
            role === 'admin'
              ? isDark ? 'bg-white text-ink-950 border-white' : 'bg-ink-900 text-white border-ink-900'
              : `${btn} border`
          }`}
        >
          {role}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className={`relative p-1.5 rounded border ${btn} transition-all`}
          >
            <BellIcon />
            {notifications.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-red-500" />
            )}
          </button>
          {showNotifs && (
            <div className={`absolute right-0 top-full mt-2 w-72 rounded border shadow-xl z-50 ${bg} ${border} border animate-fade-in`}>
              <div className={`px-3 py-2 border-b ${border} flex justify-between items-center`}>
                <span className={`text-xs font-semibold uppercase tracking-wide ${sub}`}>Alerts</span>
                <button onClick={() => useStore.getState().clearNotifications()} className={`text-xs ${sub} hover:text-red-500`}>Clear</button>
              </div>
              {notifications.length === 0 ? (
                <p className={`text-xs ${sub} px-3 py-4 text-center`}>No alerts</p>
              ) : (
                <ul className="max-h-64 overflow-y-auto">
                  {notifications.map(n => (
                    <li key={n.id} className={`px-3 py-2.5 text-xs ${sub} border-b ${border} last:border-0`}>{n.message}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className={`p-1.5 rounded border ${btn} transition-all`}
          title="Toggle theme"
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>

        {/* Reset button */}
        <button
          onClick={() => setShowResetConfirm(true)}
          className={`p-1.5 rounded border ${btn} transition-all hover:text-red-500`}
          title="Reset all transactions"
        >
          <TrashIcon />
        </button>
      </div>

      {/* Reset confirmation modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)' }}>
          <div className={`rounded-lg border ${isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200'} w-full max-w-sm mx-4 shadow-2xl animate-slide-up`}>
            <div className={`px-5 py-4 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
              <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-ink-900'}`}>Reset All Transactions?</h3>
            </div>
            <div className={`px-5 py-4 ${isDark ? 'text-ink-300' : 'text-ink-600'}`}>
              <p className="text-xs">
                This will permanently delete all transactions. This action cannot be undone.
              </p>
            </div>
            <div className={`px-5 py-3 border-t ${isDark ? 'border-ink-800' : 'border-ink-200'} flex gap-2 justify-end`}>
              <button 
                onClick={() => setShowResetConfirm(false)} 
                className={`px-4 py-2 rounded border text-xs font-mono ${isDark ? 'border-ink-700 text-ink-400' : 'border-ink-200 text-ink-500'} hover:bg-ink-50`}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  clearTransactions();
                  setShowResetConfirm(false);
                }} 
                className="px-4 py-2 rounded text-xs font-mono bg-red-600 text-white hover:bg-red-700"
              >
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
