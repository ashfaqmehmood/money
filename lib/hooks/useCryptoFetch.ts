/**
 * Custom hook for fetching and updating cryptocurrency prices
 */

import { useEffect, useState } from 'react';
import { useFinanceStore } from '@/store/useFinanceStore';
import { fetchCryptoPrices } from '@/lib/api/coingecko';

const REFRESH_INTERVAL = 60000; // 1 minute

export const useCryptoFetch = () => {
  const { cryptoAssets, updateCryptoPrices } = useFinanceStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPrices = async () => {
    if (cryptoAssets.length === 0) return;

    setIsLoading(true);
    setError(null);

    try {
      const coinIds = cryptoAssets.map((crypto) => crypto.coinGeckoId);
      const pricesData = await fetchCryptoPrices(coinIds, 'inr');

      // Transform the response to a simple map
      const pricesMap: Record<string, number> = {};
      Object.entries(pricesData).forEach(([coinId, prices]) => {
        pricesMap[coinId] = (prices as any).inr || 0;
      });

      updateCryptoPrices(pricesMap);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to fetch cryptocurrency prices');
      console.error('Crypto fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-fetch on mount and periodically
  useEffect(() => {
    fetchPrices();

    const interval = setInterval(fetchPrices, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [cryptoAssets.length]);

  return {
    isLoading,
    error,
    lastUpdated,
    refetch: fetchPrices,
  };
};
