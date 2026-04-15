import React, { useState, useEffect } from 'react';
import { useStore } from './store/useStore';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import BudgetsPage from './pages/BudgetsPage';
import './styles/globals.css';

const PAGES = {
  dashboard: DashboardPage,
  transactions: TransactionsPage,
  analytics: AnalyticsPage,
  budgets: BudgetsPage,
};

export default function App() {
  const { isDark, transactions, budgets, addNotification } = useStore();
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    const spending = {};
    transactions.forEach(t => {
      const d = new Date(t.date);
      if (t.type === 'expense' && d.getMonth() === month && d.getFullYear() === year) {
        spending[t.category] = (spending[t.category] || 0) + t.amount;
      }
    });
    Object.entries(budgets).forEach(([cat, limit]) => {
      if (limit > 0 && spending[cat] > limit) {
        addNotification(`Budget exceeded for ${cat}: spent $${spending[cat]?.toFixed(0)} of $${limit}`);
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transactions.length]);

  const PageComponent = PAGES[activePage] || DashboardPage;
  const appBg = isDark ? 'bg-ink-950' : 'bg-ink-50';

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className={`flex min-h-screen ${appBg} transition-colors duration-200`}>
        <Sidebar activePage={activePage} setActivePage={setActivePage} isDark={isDark} />
        <div className="flex-1 flex flex-col min-w-0">
          <Header activePage={activePage} setActivePage={setActivePage} isDark={isDark} />
          <main className="flex-1 px-4 md:px-6 py-5 overflow-auto">
            <PageComponent isDark={isDark} />
          </main>
        </div>
      </div>
    </div>
  );
}
