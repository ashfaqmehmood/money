/**
 * Formatting utilities for currency, dates, and numbers
 */

import { format as dateFnsFormat, formatDistance, isToday, isYesterday, parseISO } from 'date-fns';
import { Currency } from '@/types';

// ==================== Currency Formatting ====================

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.INR]: '₹',
  [Currency.USD]: '$',
  [Currency.EUR]: '€',
  [Currency.GBP]: '£',
};

export const formatCurrency = (
  amount: number,
  currency: Currency = Currency.INR,
  showDecimals: boolean = true
): string => {
  const symbol = CURRENCY_SYMBOLS[currency];
  const formatted = showDecimals
    ? amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : amount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

  return `${symbol}${formatted}`;
};

export const formatCompactCurrency = (amount: number, currency: Currency = Currency.INR): string => {
  const symbol = CURRENCY_SYMBOLS[currency];

  if (amount >= 10000000) {
    // Crores
    return `${symbol}${(amount / 10000000).toFixed(2)}Cr`;
  } else if (amount >= 100000) {
    // Lakhs
    return `${symbol}${(amount / 100000).toFixed(2)}L`;
  } else if (amount >= 1000) {
    // Thousands
    return `${symbol}${(amount / 1000).toFixed(1)}K`;
  }

  return formatCurrency(amount, currency, false);
};

// ==================== Date Formatting ====================

export const formatDate = (date: string | Date, formatString: string = 'MMM dd, yyyy'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return dateFnsFormat(dateObj, formatString);
};

export const formatRelativeDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (isToday(dateObj)) {
    return 'Today';
  }

  if (isYesterday(dateObj)) {
    return 'Yesterday';
  }

  return formatDistance(dateObj, new Date(), { addSuffix: true });
};

export const formatDateTime = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return dateFnsFormat(dateObj, 'MMM dd, yyyy • hh:mm a');
};

// ==================== Number Formatting ====================

export const formatNumber = (num: number, decimals: number = 0): string => {
  return num.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
};

// ==================== Text Formatting ====================

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

export const capitalizeFirst = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

export const formatAccountNumber = (accountNumber: string): string => {
  // Format as XXXX XXXX XXXX
  return accountNumber.replace(/(\d{4})(?=\d)/g, '$1 ');
};

export const maskAccountNumber = (accountNumber: string): string => {
  // Show only last 4 digits
  if (accountNumber.length <= 4) return accountNumber;
  return `**** ${accountNumber.slice(-4)}`;
};

// ==================== Greeting ====================

export const getGreeting = (): string => {
  const hour = new Date().getHours();

  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 21) return 'Good Evening';
  return 'Good Night';
};
