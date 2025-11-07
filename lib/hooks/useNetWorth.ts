/**
 * Custom hook for calculating and tracking net worth
 */

import { useMemo } from 'react';
import { useFinanceStore } from '@/store/useFinanceStore';

export const useNetWorth = () => {
  const { getNetWorth, getTotalBalance, getMonthlySpending, getYearlySpending } =
    useFinanceStore();

  const netWorthData = useMemo(() => getNetWorth(), [getNetWorth]);
  const totalBalance = useMemo(() => getTotalBalance(), [getTotalBalance]);
  const monthlySpending = useMemo(() => getMonthlySpending(), [getMonthlySpending]);
  const yearlySpending = useMemo(() => getYearlySpending(), [getYearlySpending]);

  return {
    netWorth: netWorthData.netWorth,
    totalAssets: netWorthData.totalAssets,
    totalLiabilities: netWorthData.totalLiabilities,
    accounts: netWorthData.accounts,
    crypto: netWorthData.crypto,
    investments: netWorthData.investments,
    receivables: netWorthData.receivables,
    totalBalance,
    monthlySpending,
    yearlySpending,
  };
};
