import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { sampleTransactions, defaultBudgets } from '../data/sampleData';

export const useStore = create(
  persist(
    (set, get) => ({
      // --- Theme ---
      isDark: true,
      toggleTheme: () => set((s) => ({ isDark: !s.isDark })),

      // --- Role ---
      role: 'viewer', // 'viewer' | 'admin'
      toggleRole: () =>
        set((s) => ({ role: s.role === 'viewer' ? 'admin' : 'viewer' })),

      // --- Transactions ---
      transactions: sampleTransactions,
      addTransaction: (tx) =>
        set((s) => ({ transactions: [tx, ...s.transactions] })),
      removeTransaction: (id) =>
        set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) })),
      importTransactions: (txs) =>
        set((s) => ({ transactions: [...txs, ...s.transactions] })),
      clearTransactions: () =>
        set({ transactions: [] }),

      // --- Budgets ---
      budgets: defaultBudgets,
      setBudget: (category, amount) =>
        set((s) => ({ budgets: { ...s.budgets, [category]: amount } })),

      // --- Notifications ---
      notifications: [],
      addNotification: (msg) =>
        set((s) => ({
          notifications: [
            { id: Date.now(), message: msg, timestamp: new Date().toISOString() },
            ...s.notifications.slice(0, 9),
          ],
        })),
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'finance-dashboard-state',
      partialize: (s) => ({
        isDark: s.isDark,
        role: s.role,
        transactions: s.transactions,
        budgets: s.budgets,
        notifications: s.notifications,
      }),
    }
  )
);
