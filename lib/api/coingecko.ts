/**
 * CoinGecko API Integration
 * Fetch real-time cryptocurrency prices
 */

import axios from 'axios';
import { CoinGeckoPriceResponse } from '@/types';

const COINGECKO_BASE_URL = 'https://api.coingecko.com/api/v3';

/**
 * Fetch current prices for multiple cryptocurrencies
 * @param coinIds - Array of CoinGecko coin IDs (e.g., ['bitcoin', 'ethereum'])
 * @param vsCurrency - Target currency (default: 'usd')
 */
export const fetchCryptoPrices = async (
  coinIds: string[],
  vsCurrency: string = 'usd'
): Promise<CoinGeckoPriceResponse> => {
  try {
    const idsString = coinIds.join(',');
    const response = await axios.get(`${COINGECKO_BASE_URL}/simple/price`, {
      params: {
        ids: idsString,
        vs_currencies: vsCurrency.toLowerCase(),
        include_24hr_change: true,
        include_market_cap: false,
      },
      timeout: 10000,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching crypto prices:', error);
    throw new Error('Failed to fetch cryptocurrency prices');
  }
};

/**
 * Search for a cryptocurrency by name or symbol
 * @param query - Search query (name or symbol)
 */
export const searchCrypto = async (query: string): Promise<any[]> => {
  try {
    const response = await axios.get(`${COINGECKO_BASE_URL}/search`, {
      params: { query },
      timeout: 10000,
    });

    return response.data.coins || [];
  } catch (error) {
    console.error('Error searching crypto:', error);
    throw new Error('Failed to search cryptocurrency');
  }
};

/**
 * Get detailed information about a specific cryptocurrency
 * @param coinId - CoinGecko coin ID
 */
export const getCryptoDetails = async (coinId: string): Promise<any> => {
  try {
    const response = await axios.get(`${COINGECKO_BASE_URL}/coins/${coinId}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
      },
      timeout: 10000,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching crypto details:', error);
    throw new Error('Failed to fetch cryptocurrency details');
  }
};

/**
 * Convert price between currencies
 * @param amount - Amount to convert
 * @param fromCurrency - Source currency
 * @param toCurrency - Target currency
 */
export const convertCurrency = async (
  amount: number,
  fromCurrency: string,
  toCurrency: string
): Promise<number> => {
  try {
    // CoinGecko provides exchange rates via simple/price endpoint
    const response = await axios.get(`${COINGECKO_BASE_URL}/simple/price`, {
      params: {
        ids: 'bitcoin', // Use BTC as intermediary
        vs_currencies: `${fromCurrency},${toCurrency}`.toLowerCase(),
      },
      timeout: 10000,
    });

    const rates = response.data.bitcoin;
    const fromRate = rates[fromCurrency.toLowerCase()];
    const toRate = rates[toCurrency.toLowerCase()];

    if (!fromRate || !toRate) {
      throw new Error('Invalid currency conversion');
    }

    // Convert via BTC as intermediary
    const btcAmount = amount / fromRate;
    const convertedAmount = btcAmount * toRate;

    return convertedAmount;
  } catch (error) {
    console.error('Error converting currency:', error);
    throw new Error('Failed to convert currency');
  }
};

/**
 * Fetch historical price data for charting
 * @param coinId - CoinGecko coin ID
 * @param days - Number of days of historical data
 * @param vsCurrency - Target currency
 */
export const fetchHistoricalPrices = async (
  coinId: string,
  days: number = 30,
  vsCurrency: string = 'usd'
): Promise<[number, number][]> => {
  try {
    const response = await axios.get(
      `${COINGECKO_BASE_URL}/coins/${coinId}/market_chart`,
      {
        params: {
          vs_currency: vsCurrency.toLowerCase(),
          days: days.toString(),
          interval: days > 90 ? 'daily' : 'hourly',
        },
        timeout: 10000,
      }
    );

    return response.data.prices || [];
  } catch (error) {
    console.error('Error fetching historical prices:', error);
    throw new Error('Failed to fetch historical cryptocurrency prices');
  }
};

// ==================== Popular Coin IDs ====================

export const POPULAR_COINS = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  binancecoin: 'binancecoin',
  cardano: 'cardano',
  solana: 'solana',
  ripple: 'ripple',
  polkadot: 'polkadot',
  dogecoin: 'dogecoin',
  avalanche: 'avalanche-2',
  polygon: 'matic-network',
  shiba: 'shiba-inu',
  tron: 'tron',
} as const;

export type PopularCoinId = keyof typeof POPULAR_COINS;
