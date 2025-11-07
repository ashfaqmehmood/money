/**
 * Seed Data for Testing and Demo
 * Provides sample data to populate the app
 */

import {
  Transaction,
  Account,
  CryptoAsset,
  Investment,
  Receivable,
  Bill,
  TransactionType,
  AccountType,
  Currency,
  BillFrequency,
} from '@/types';
import { subDays, addDays, format } from 'date-fns';

// Helper to generate IDs
const generateId = () => `seed-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Sample Accounts
export const sampleAccounts: Account[] = [
  {
    id: generateId(),
    name: 'HDFC Savings',
    type: AccountType.BANK,
    balance: 125000,
    currency: Currency.INR,
    bankName: 'HDFC Bank',
    accountNumber: '50200012345678',
    ifscCode: 'HDFC0001234',
    color: '#004C8C',
    isActive: true,
    createdAt: subDays(new Date(), 180).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    name: 'ICICI Credit Card',
    type: AccountType.CREDIT_CARD,
    balance: -15000,
    currency: Currency.INR,
    bankName: 'ICICI Bank',
    accountNumber: '4532********1234',
    color: '#F37021',
    isActive: true,
    createdAt: subDays(new Date(), 365).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    name: 'Cash Wallet',
    type: AccountType.CASH,
    balance: 5000,
    currency: Currency.INR,
    color: '#10B981',
    isActive: true,
    createdAt: subDays(new Date(), 90).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Sample Transactions
export const sampleTransactions: Transaction[] = [
  {
    id: generateId(),
    amount: 50000,
    type: TransactionType.INCOME,
    category: 'Salary',
    tags: ['monthly', 'primary-income'],
    description: 'Monthly Salary - December',
    accountId: sampleAccounts[0].id,
    date: subDays(new Date(), 5).toISOString(),
    createdAt: subDays(new Date(), 5).toISOString(),
    updatedAt: subDays(new Date(), 5).toISOString(),
  },
  {
    id: generateId(),
    amount: 1250,
    type: TransactionType.EXPENSE,
    category: 'Food & Dining',
    tags: ['restaurant', 'weekend'],
    description: 'Dinner at Mainland China',
    accountId: sampleAccounts[1].id,
    date: subDays(new Date(), 2).toISOString(),
    createdAt: subDays(new Date(), 2).toISOString(),
    updatedAt: subDays(new Date(), 2).toISOString(),
  },
  {
    id: generateId(),
    amount: 850,
    type: TransactionType.EXPENSE,
    category: 'Transportation',
    tags: ['fuel', 'car'],
    description: 'Petrol - Shell Station',
    accountId: sampleAccounts[2].id,
    date: subDays(new Date(), 3).toISOString(),
    createdAt: subDays(new Date(), 3).toISOString(),
    updatedAt: subDays(new Date(), 3).toISOString(),
  },
  {
    id: generateId(),
    amount: 4500,
    type: TransactionType.EXPENSE,
    category: 'Shopping',
    tags: ['online', 'amazon'],
    description: 'Amazon - Electronics',
    accountId: sampleAccounts[1].id,
    date: subDays(new Date(), 7).toISOString(),
    createdAt: subDays(new Date(), 7).toISOString(),
    updatedAt: subDays(new Date(), 7).toISOString(),
  },
  {
    id: generateId(),
    amount: 2000,
    type: TransactionType.EXPENSE,
    category: 'Entertainment',
    tags: ['movies', 'weekend'],
    description: 'PVR Cinemas',
    accountId: sampleAccounts[0].id,
    date: subDays(new Date(), 4).toISOString(),
    createdAt: subDays(new Date(), 4).toISOString(),
    updatedAt: subDays(new Date(), 4).toISOString(),
  },
  {
    id: generateId(),
    amount: 15000,
    type: TransactionType.TRANSFER,
    category: 'Transfer',
    tags: ['savings', 'investment'],
    description: 'Transfer to Investment Account',
    accountId: sampleAccounts[0].id,
    date: subDays(new Date(), 10).toISOString(),
    createdAt: subDays(new Date(), 10).toISOString(),
    updatedAt: subDays(new Date(), 10).toISOString(),
  },
  {
    id: generateId(),
    amount: 3200,
    type: TransactionType.EXPENSE,
    category: 'Food & Dining',
    tags: ['groceries', 'monthly'],
    description: 'BigBasket - Monthly Groceries',
    accountId: sampleAccounts[0].id,
    date: subDays(new Date(), 8).toISOString(),
    createdAt: subDays(new Date(), 8).toISOString(),
    updatedAt: subDays(new Date(), 8).toISOString(),
  },
  {
    id: generateId(),
    amount: 1500,
    type: TransactionType.EXPENSE,
    category: 'Health & Fitness',
    tags: ['gym', 'subscription'],
    description: 'Gym Membership - Monthly',
    accountId: sampleAccounts[0].id,
    date: subDays(new Date(), 15).toISOString(),
    createdAt: subDays(new Date(), 15).toISOString(),
    updatedAt: subDays(new Date(), 15).toISOString(),
  },
];

// Sample Crypto Assets
export const sampleCrypto: CryptoAsset[] = [
  {
    id: generateId(),
    symbol: 'BTC',
    name: 'Bitcoin',
    amount: 0.05,
    coinGeckoId: 'bitcoin',
    currentPrice: 3500000,
    totalValue: 175000,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: generateId(),
    symbol: 'ETH',
    name: 'Ethereum',
    amount: 0.5,
    coinGeckoId: 'ethereum',
    currentPrice: 200000,
    totalValue: 100000,
    lastUpdated: new Date().toISOString(),
  },
];

// Sample Investments
export const sampleInvestments: Investment[] = [
  {
    id: generateId(),
    name: 'SBI Bluechip Fund',
    type: 'Mutual Fund',
    amount: 50000,
    currency: Currency.INR,
    description: 'Direct Growth',
    createdAt: subDays(new Date(), 120).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    name: 'Gold ETF',
    type: 'Gold',
    amount: 25000,
    currency: Currency.INR,
    description: 'Digital Gold',
    createdAt: subDays(new Date(), 60).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Sample Receivables
export const sampleReceivables: Receivable[] = [
  {
    id: generateId(),
    fromPerson: 'Rahul Sharma',
    amount: 5000,
    currency: Currency.INR,
    dueDate: addDays(new Date(), 7).toISOString(),
    notes: 'Loan for car repair',
    isPaid: false,
    reminderDate: addDays(new Date(), 5).toISOString(),
    createdAt: subDays(new Date(), 30).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Sample Bills
export const sampleBills: Bill[] = [
  {
    id: generateId(),
    name: 'Electricity Bill',
    amount: 2500,
    currency: Currency.INR,
    frequency: BillFrequency.MONTHLY,
    dueDate: '15',
    accountId: sampleAccounts[0].id,
    category: 'Utilities',
    isActive: true,
    isPaid: false,
    nextDueDate: addDays(new Date(), 10).toISOString(),
    notificationEnabled: true,
    notificationDaysBefore: 3,
    createdAt: subDays(new Date(), 180).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    name: 'Netflix Subscription',
    amount: 649,
    currency: Currency.INR,
    frequency: BillFrequency.MONTHLY,
    dueDate: '1',
    accountId: sampleAccounts[1].id,
    category: 'Entertainment',
    isActive: true,
    isPaid: false,
    nextDueDate: addDays(new Date(), 5).toISOString(),
    notificationEnabled: true,
    notificationDaysBefore: 2,
    createdAt: subDays(new Date(), 365).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    name: 'Internet Bill',
    amount: 999,
    currency: Currency.INR,
    frequency: BillFrequency.MONTHLY,
    dueDate: '20',
    accountId: sampleAccounts[0].id,
    category: 'Utilities',
    isActive: true,
    isPaid: false,
    nextDueDate: addDays(new Date(), 15).toISOString(),
    notificationEnabled: true,
    notificationDaysBefore: 3,
    createdAt: subDays(new Date(), 365).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Function to load seed data into store
export const loadSeedData = async () => {
  const { useFinanceStore } = await import('@/store/useFinanceStore');
  const store = useFinanceStore.getState();

  // Only load if no data exists
  if (store.accounts.length === 0) {
    // Load accounts
    sampleAccounts.forEach((account) => {
      store.addAccount({
        ...account,
        id: undefined as any,
        createdAt: undefined as any,
        updatedAt: undefined as any,
      });
    });
  }

  if (store.transactions.length === 0) {
    // Load transactions (with updated account IDs)
    const accounts = useFinanceStore.getState().accounts;
    sampleTransactions.forEach((transaction, index) => {
      store.addTransaction({
        ...transaction,
        accountId: accounts[index % accounts.length]?.id || accounts[0].id,
        id: undefined as any,
        createdAt: undefined as any,
        updatedAt: undefined as any,
      });
    });
  }

  if (store.cryptoAssets.length === 0) {
    // Load crypto
    sampleCrypto.forEach((crypto) => {
      store.addCryptoAsset({
        ...crypto,
        id: undefined as any,
      });
    });
  }

  if (store.investments.length === 0) {
    // Load investments
    sampleInvestments.forEach((investment) => {
      store.addInvestment({
        ...investment,
        id: undefined as any,
        createdAt: undefined as any,
        updatedAt: undefined as any,
      });
    });
  }

  if (store.receivables.length === 0) {
    // Load receivables
    sampleReceivables.forEach((receivable) => {
      store.addReceivable({
        ...receivable,
        id: undefined as any,
        createdAt: undefined as any,
        updatedAt: undefined as any,
      });
    });
  }

  if (store.bills.length === 0) {
    // Load bills
    const accounts = useFinanceStore.getState().accounts;
    sampleBills.forEach((bill) => {
      store.addBill({
        ...bill,
        accountId: accounts[0]?.id,
        id: undefined as any,
        createdAt: undefined as any,
        updatedAt: undefined as any,
      });
    });
  }
};
