/**
 * Core TypeScript types for the Money Finance App
 * Production-grade type definitions with strict typing
 */

// ==================== Enums ====================

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
  TRANSFER = 'transfer',
}

export enum AccountType {
  BANK = 'bank',
  CASH = 'cash',
  CREDIT_CARD = 'credit_card',
  INVESTMENT = 'investment',
  CRYPTO = 'crypto',
  OTHER = 'other',
}

export enum BillFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
  CUSTOM = 'custom',
}

export enum Currency {
  INR = 'INR',
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
}

export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}

// ==================== Core Models ====================

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  tags: string[];
  description: string;
  accountId: string;
  date: string; // ISO 8601 format
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, any>;
}

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: Currency;
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
  icon?: string;
  color?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CryptoAsset {
  id: string;
  symbol: string; // e.g., 'BTC', 'ETH'
  name: string; // e.g., 'Bitcoin', 'Ethereum'
  amount: number;
  coinGeckoId: string; // For API fetching
  currentPrice?: number; // Current price in base currency
  totalValue?: number; // amount * currentPrice
  lastUpdated?: string;
}

export interface Investment {
  id: string;
  name: string;
  type: string; // e.g., 'Mutual Fund', 'Gold', 'Stocks'
  amount: number;
  currency: Currency;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Receivable {
  id: string;
  fromPerson: string;
  amount: number;
  currency: Currency;
  dueDate?: string;
  notes?: string;
  isPaid: boolean;
  reminderDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  currency: Currency;
  frequency: BillFrequency;
  dueDate: string; // Day of month (1-31) or ISO date
  accountId?: string;
  category: string;
  isActive: boolean;
  isPaid: boolean;
  lastPaidDate?: string;
  nextDueDate: string;
  notificationEnabled: boolean;
  notificationDaysBefore: number; // Days before due date to notify
  createdAt: string;
  updatedAt: string;
}

// ==================== Analytics & Insights ====================

export interface SpendingByCategory {
  category: string;
  amount: number;
  percentage: number;
  transactionCount: number;
}

export interface SpendingTrend {
  date: string;
  amount: number;
}

export interface InsightData {
  monthlySpending: number;
  yearlySpending: number;
  topCategories: SpendingByCategory[];
  trendData: SpendingTrend[];
  comparisonPercentage: number; // vs previous period
}

export interface AIInsight {
  id: string;
  type: 'warning' | 'info' | 'success' | 'tip';
  title: string;
  message: string;
  category?: string;
  generatedAt: string;
}

// ==================== User Preferences ====================

export interface UserPreferences {
  theme: ThemeMode;
  currency: Currency;
  baseCurrency: Currency;
  userName?: string;
  notificationsEnabled: boolean;
  biometricEnabled: boolean;
}

// ==================== API Responses ====================

export interface CoinGeckoPriceResponse {
  [coinId: string]: {
    [currency: string]: number;
  };
}

export interface OpenAIInsightRequest {
  transactions: Transaction[];
  timeframe: 'monthly' | 'quarterly' | 'yearly';
  focusAreas?: string[];
}

export interface OpenAIInsightResponse {
  insights: AIInsight[];
  summary: string;
}

// ==================== UI State ====================

export interface NetWorthSummary {
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  accounts: Account[];
  crypto: CryptoAsset[];
  investments: Investment[];
  receivables: Receivable[];
}

export interface TransactionFilters {
  type?: TransactionType;
  category?: string;
  dateFrom?: string;
  dateTo?: string;
  accountId?: string;
  searchQuery?: string;
  tags?: string[];
}

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

// ==================== Database Schema ====================

export interface DatabaseSchema {
  transactions: Transaction[];
  accounts: Account[];
  cryptoAssets: CryptoAsset[];
  investments: Investment[];
  receivables: Receivable[];
  bills: Bill[];
  userPreferences: UserPreferences;
}

// ==================== Utility Types ====================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type CreateTransactionInput = Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateTransactionInput = Partial<CreateTransactionInput> & { id: string };

export type CreateAccountInput = Omit<Account, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateAccountInput = Partial<CreateAccountInput> & { id: string };

export type CreateBillInput = Omit<Bill, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateBillInput = Partial<CreateBillInput> & { id: string };
