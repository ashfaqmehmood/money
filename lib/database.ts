/**
 * SQLite Database Setup and Management
 * Production-grade database with migrations and type-safe queries
 */

import * as SQLite from 'expo-sqlite';
import { Transaction, Account, CryptoAsset, Investment, Receivable, Bill } from '@/types';

const DB_NAME = 'money.db';

let db: SQLite.SQLiteDatabase | null = null;

// ==================== Database Initialization ====================

export const initDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (db) return db;

  db = await SQLite.openDatabaseAsync(DB_NAME);

  await createTables(db);
  await runMigrations(db);

  return db;
};

export const getDatabase = (): SQLite.SQLiteDatabase => {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
};

// ==================== Create Tables ====================

const createTables = async (database: SQLite.SQLiteDatabase) => {
  // Transactions Table
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      amount REAL NOT NULL,
      type TEXT NOT NULL,
      category TEXT NOT NULL,
      tags TEXT,
      description TEXT,
      accountId TEXT NOT NULL,
      date TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      metadata TEXT
    );
  `);

  // Accounts Table
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      balance REAL NOT NULL,
      currency TEXT NOT NULL,
      bankName TEXT,
      accountNumber TEXT,
      ifscCode TEXT,
      icon TEXT,
      color TEXT,
      isActive INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
  `);

  // Crypto Assets Table
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS crypto_assets (
      id TEXT PRIMARY KEY,
      symbol TEXT NOT NULL,
      name TEXT NOT NULL,
      amount REAL NOT NULL,
      coinGeckoId TEXT NOT NULL,
      currentPrice REAL,
      totalValue REAL,
      lastUpdated TEXT
    );
  `);

  // Investments Table
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS investments (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      amount REAL NOT NULL,
      currency TEXT NOT NULL,
      description TEXT,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
  `);

  // Receivables Table
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS receivables (
      id TEXT PRIMARY KEY,
      fromPerson TEXT NOT NULL,
      amount REAL NOT NULL,
      currency TEXT NOT NULL,
      dueDate TEXT,
      notes TEXT,
      isPaid INTEGER NOT NULL DEFAULT 0,
      reminderDate TEXT,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
  `);

  // Bills Table
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS bills (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      amount REAL NOT NULL,
      currency TEXT NOT NULL,
      frequency TEXT NOT NULL,
      dueDate TEXT NOT NULL,
      accountId TEXT,
      category TEXT NOT NULL,
      isActive INTEGER NOT NULL DEFAULT 1,
      isPaid INTEGER NOT NULL DEFAULT 0,
      lastPaidDate TEXT,
      nextDueDate TEXT NOT NULL,
      notificationEnabled INTEGER NOT NULL DEFAULT 1,
      notificationDaysBefore INTEGER NOT NULL DEFAULT 3,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
  `);

  // User Preferences Table
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS user_preferences (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      theme TEXT NOT NULL,
      currency TEXT NOT NULL,
      baseCurrency TEXT NOT NULL,
      userName TEXT,
      notificationsEnabled INTEGER NOT NULL DEFAULT 1,
      biometricEnabled INTEGER NOT NULL DEFAULT 0
    );
  `);

  // Create indexes for better query performance
  await database.execAsync(`
    CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
    CREATE INDEX IF NOT EXISTS idx_transactions_account ON transactions(accountId);
    CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
    CREATE INDEX IF NOT EXISTS idx_bills_nextDueDate ON bills(nextDueDate);
  `);
};

// ==================== Migrations ====================

const runMigrations = async (database: SQLite.SQLiteDatabase) => {
  // Version tracking table
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS schema_version (
      version INTEGER PRIMARY KEY
    );
  `);

  // Get current version
  const result = await database.getFirstAsync<{ version: number }>(
    'SELECT version FROM schema_version ORDER BY version DESC LIMIT 1'
  );

  const currentVersion = result?.version || 0;

  // Run migrations based on version
  if (currentVersion < 1) {
    // Migration 1: Initial schema (already created above)
    await database.runAsync('INSERT INTO schema_version (version) VALUES (1)');
  }

  // Future migrations can be added here
  // if (currentVersion < 2) { ... }
};

// ==================== Helper Functions ====================

export const serializeTags = (tags: string[]): string => {
  return JSON.stringify(tags);
};

export const deserializeTags = (tags: string): string[] => {
  try {
    return JSON.parse(tags) as string[];
  } catch {
    return [];
  }
};

export const serializeMetadata = (metadata?: Record<string, any>): string | null => {
  return metadata ? JSON.stringify(metadata) : null;
};

export const deserializeMetadata = (metadata: string | null): Record<string, any> | undefined => {
  if (!metadata) return undefined;
  try {
    return JSON.parse(metadata);
  } catch {
    return undefined;
  }
};

export const boolToInt = (value: boolean): number => (value ? 1 : 0);
export const intToBool = (value: number): boolean => value === 1;

// ==================== Backup & Restore ====================

export const exportDatabase = async (): Promise<string> => {
  const database = getDatabase();

  const data = {
    transactions: await database.getAllAsync('SELECT * FROM transactions'),
    accounts: await database.getAllAsync('SELECT * FROM accounts'),
    cryptoAssets: await database.getAllAsync('SELECT * FROM crypto_assets'),
    investments: await database.getAllAsync('SELECT * FROM investments'),
    receivables: await database.getAllAsync('SELECT * FROM receivables'),
    bills: await database.getAllAsync('SELECT * FROM bills'),
    userPreferences: await database.getFirstAsync('SELECT * FROM user_preferences'),
  };

  return JSON.stringify(data, null, 2);
};

export const importDatabase = async (jsonData: string): Promise<void> => {
  const database = getDatabase();
  const data = JSON.parse(jsonData);

  // Clear existing data
  await database.execAsync(`
    DELETE FROM transactions;
    DELETE FROM accounts;
    DELETE FROM crypto_assets;
    DELETE FROM investments;
    DELETE FROM receivables;
    DELETE FROM bills;
  `);

  // Import transactions
  if (data.transactions) {
    for (const transaction of data.transactions) {
      await database.runAsync(
        `INSERT INTO transactions (id, amount, type, category, tags, description, accountId, date, createdAt, updatedAt, metadata)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          transaction.id,
          transaction.amount,
          transaction.type,
          transaction.category,
          transaction.tags,
          transaction.description,
          transaction.accountId,
          transaction.date,
          transaction.createdAt,
          transaction.updatedAt,
          transaction.metadata,
        ]
      );
    }
  }

  // Import accounts
  if (data.accounts) {
    for (const account of data.accounts) {
      await database.runAsync(
        `INSERT INTO accounts (id, name, type, balance, currency, bankName, accountNumber, ifscCode, icon, color, isActive, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          account.id,
          account.name,
          account.type,
          account.balance,
          account.currency,
          account.bankName,
          account.accountNumber,
          account.ifscCode,
          account.icon,
          account.color,
          account.isActive,
          account.createdAt,
          account.updatedAt,
        ]
      );
    }
  }

  // Similar imports for other tables...
};

// ==================== Clear All Data ====================

export const clearAllData = async (): Promise<void> => {
  const database = getDatabase();

  await database.execAsync(`
    DELETE FROM transactions;
    DELETE FROM accounts;
    DELETE FROM crypto_assets;
    DELETE FROM investments;
    DELETE FROM receivables;
    DELETE FROM bills;
  `);
};
