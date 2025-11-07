/**
 * Zustand Store for Finance App
 * Centralized state management with persistence and computed values
 */

import { create } from 'zustand';
import {
  Transaction,
  Account,
  CryptoAsset,
  Investment,
  Receivable,
  Bill,
  UserPreferences,
  TransactionType,
  Currency,
  ThemeMode,
  NetWorthSummary,
  CreateTransactionInput,
  CreateAccountInput,
  CreateBillInput,
} from '@/types';

interface FinanceState {
  // ==================== Data State ====================
  transactions: Transaction[];
  accounts: Account[];
  cryptoAssets: CryptoAsset[];
  investments: Investment[];
  receivables: Receivable[];
  bills: Bill[];
  userPreferences: UserPreferences;

  // ==================== UI State ====================
  isLoading: boolean;
  isDarkMode: boolean;

  // ==================== Computed Values ====================
  getNetWorth: () => NetWorthSummary;
  getTotalBalance: () => number;
  getMonthlySpending: () => number;
  getYearlySpending: () => number;

  // ==================== Transaction Actions ====================
  addTransaction: (transaction: CreateTransactionInput) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  getTransactionsByAccount: (accountId: string) => Transaction[];
  getTransactionsByCategory: (category: string) => Transaction[];

  // ==================== Account Actions ====================
  addAccount: (account: CreateAccountInput) => void;
  updateAccount: (id: string, updates: Partial<Account>) => void;
  deleteAccount: (id: string) => void;
  updateAccountBalance: (id: string, balance: number) => void;

  // ==================== Crypto Actions ====================
  addCryptoAsset: (asset: Omit<CryptoAsset, 'id'>) => void;
  updateCryptoAsset: (id: string, updates: Partial<CryptoAsset>) => void;
  deleteCryptoAsset: (id: string) => void;
  updateCryptoPrices: (prices: Record<string, number>) => void;

  // ==================== Investment Actions ====================
  addInvestment: (investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateInvestment: (id: string, updates: Partial<Investment>) => void;
  deleteInvestment: (id: string) => void;

  // ==================== Receivable Actions ====================
  addReceivable: (receivable: Omit<Receivable, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateReceivable: (id: string, updates: Partial<Receivable>) => void;
  deleteReceivable: (id: string) => void;
  markReceivableAsPaid: (id: string) => void;

  // ==================== Bill Actions ====================
  addBill: (bill: CreateBillInput) => void;
  updateBill: (id: string, updates: Partial<Bill>) => void;
  deleteBill: (id: string) => void;
  markBillAsPaid: (id: string) => void;
  getUpcomingBills: () => Bill[];

  // ==================== Theme Actions ====================
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;

  // ==================== Utility Actions ====================
  setLoading: (loading: boolean) => void;
  clearAllData: () => void;
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const useFinanceStore = create<FinanceState>((set, get) => ({
  // ==================== Initial State ====================
  transactions: [],
  accounts: [],
  cryptoAssets: [],
  investments: [],
  receivables: [],
  bills: [],
  userPreferences: {
    theme: ThemeMode.SYSTEM,
    currency: Currency.INR,
    baseCurrency: Currency.INR,
    userName: 'Ashfaq',
    notificationsEnabled: true,
    biometricEnabled: false,
  },
  isLoading: false,
  isDarkMode: false,

  // ==================== Computed Values ====================
  getNetWorth: () => {
    const state = get();

    const accountsTotal = state.accounts
      .filter(acc => acc.isActive)
      .reduce((sum, acc) => sum + acc.balance, 0);

    const cryptoTotal = state.cryptoAssets.reduce(
      (sum, crypto) => sum + (crypto.totalValue || 0),
      0
    );

    const investmentsTotal = state.investments.reduce(
      (sum, inv) => sum + inv.amount,
      0
    );

    const receivablesTotal = state.receivables
      .filter(rec => !rec.isPaid)
      .reduce((sum, rec) => sum + rec.amount, 0);

    const totalAssets = accountsTotal + cryptoTotal + investmentsTotal + receivablesTotal;

    return {
      totalAssets,
      totalLiabilities: 0, // Can be extended for credit cards, loans
      netWorth: totalAssets,
      accounts: state.accounts,
      crypto: state.cryptoAssets,
      investments: state.investments,
      receivables: state.receivables,
    };
  },

  getTotalBalance: () => {
    const state = get();
    return state.accounts
      .filter(acc => acc.isActive)
      .reduce((sum, acc) => sum + acc.balance, 0);
  },

  getMonthlySpending: () => {
    const state = get();
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

    return state.transactions
      .filter(t => t.type === TransactionType.EXPENSE && t.date >= firstDayOfMonth)
      .reduce((sum, t) => sum + t.amount, 0);
  },

  getYearlySpending: () => {
    const state = get();
    const now = new Date();
    const firstDayOfYear = new Date(now.getFullYear(), 0, 1).toISOString();

    return state.transactions
      .filter(t => t.type === TransactionType.EXPENSE && t.date >= firstDayOfYear)
      .reduce((sum, t) => sum + t.amount, 0);
  },

  // ==================== Transaction Actions ====================
  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [
        ...state.transactions,
        {
          ...transaction,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    })),

  updateTransaction: (id, updates) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      ),
    })),

  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),

  getTransactionsByAccount: (accountId) => {
    return get().transactions.filter((t) => t.accountId === accountId);
  },

  getTransactionsByCategory: (category) => {
    return get().transactions.filter((t) => t.category === category);
  },

  // ==================== Account Actions ====================
  addAccount: (account) =>
    set((state) => ({
      accounts: [
        ...state.accounts,
        {
          ...account,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    })),

  updateAccount: (id, updates) =>
    set((state) => ({
      accounts: state.accounts.map((a) =>
        a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a
      ),
    })),

  deleteAccount: (id) =>
    set((state) => ({
      accounts: state.accounts.filter((a) => a.id !== id),
    })),

  updateAccountBalance: (id, balance) =>
    set((state) => ({
      accounts: state.accounts.map((a) =>
        a.id === id ? { ...a, balance, updatedAt: new Date().toISOString() } : a
      ),
    })),

  // ==================== Crypto Actions ====================
  addCryptoAsset: (asset) =>
    set((state) => ({
      cryptoAssets: [...state.cryptoAssets, { ...asset, id: generateId() }],
    })),

  updateCryptoAsset: (id, updates) =>
    set((state) => ({
      cryptoAssets: state.cryptoAssets.map((c) =>
        c.id === id ? { ...c, ...updates, lastUpdated: new Date().toISOString() } : c
      ),
    })),

  deleteCryptoAsset: (id) =>
    set((state) => ({
      cryptoAssets: state.cryptoAssets.filter((c) => c.id !== id),
    })),

  updateCryptoPrices: (prices) =>
    set((state) => ({
      cryptoAssets: state.cryptoAssets.map((crypto) => {
        const price = prices[crypto.coinGeckoId];
        if (price !== undefined) {
          return {
            ...crypto,
            currentPrice: price,
            totalValue: crypto.amount * price,
            lastUpdated: new Date().toISOString(),
          };
        }
        return crypto;
      }),
    })),

  // ==================== Investment Actions ====================
  addInvestment: (investment) =>
    set((state) => ({
      investments: [
        ...state.investments,
        {
          ...investment,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    })),

  updateInvestment: (id, updates) =>
    set((state) => ({
      investments: state.investments.map((i) =>
        i.id === id ? { ...i, ...updates, updatedAt: new Date().toISOString() } : i
      ),
    })),

  deleteInvestment: (id) =>
    set((state) => ({
      investments: state.investments.filter((i) => i.id !== id),
    })),

  // ==================== Receivable Actions ====================
  addReceivable: (receivable) =>
    set((state) => ({
      receivables: [
        ...state.receivables,
        {
          ...receivable,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    })),

  updateReceivable: (id, updates) =>
    set((state) => ({
      receivables: state.receivables.map((r) =>
        r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
      ),
    })),

  deleteReceivable: (id) =>
    set((state) => ({
      receivables: state.receivables.filter((r) => r.id !== id),
    })),

  markReceivableAsPaid: (id) =>
    set((state) => ({
      receivables: state.receivables.map((r) =>
        r.id === id
          ? { ...r, isPaid: true, updatedAt: new Date().toISOString() }
          : r
      ),
    })),

  // ==================== Bill Actions ====================
  addBill: (bill) =>
    set((state) => ({
      bills: [
        ...state.bills,
        {
          ...bill,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    })),

  updateBill: (id, updates) =>
    set((state) => ({
      bills: state.bills.map((b) =>
        b.id === id ? { ...b, ...updates, updatedAt: new Date().toISOString() } : b
      ),
    })),

  deleteBill: (id) =>
    set((state) => ({
      bills: state.bills.filter((b) => b.id !== id),
    })),

  markBillAsPaid: (id) =>
    set((state) => ({
      bills: state.bills.map((b) =>
        b.id === id
          ? {
              ...b,
              isPaid: true,
              lastPaidDate: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : b
      ),
    })),

  getUpcomingBills: () => {
    const state = get();
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return state.bills
      .filter((b) => b.isActive && !b.isPaid)
      .filter((b) => {
        const dueDate = new Date(b.nextDueDate);
        return dueDate <= thirtyDaysFromNow;
      })
      .sort((a, b) => new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime());
  },

  // ==================== Theme Actions ====================
  toggleTheme: () =>
    set((state) => ({
      isDarkMode: !state.isDarkMode,
    })),

  setTheme: (mode) =>
    set((state) => ({
      userPreferences: { ...state.userPreferences, theme: mode },
    })),

  // ==================== Utility Actions ====================
  setLoading: (loading) => set({ isLoading: loading }),

  clearAllData: () =>
    set({
      transactions: [],
      accounts: [],
      cryptoAssets: [],
      investments: [],
      receivables: [],
      bills: [],
    }),
}));
