/**
 * OpenAI API Integration
 * Generate AI-powered spending insights and financial recommendations
 */

import axios from 'axios';
import { Transaction, AIInsight, OpenAIInsightRequest } from '@/types';
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns';

// Note: In production, this should be stored in environment variables
const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY || '';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Generate AI insights from transaction data
 */
export const generateInsights = async (
  request: OpenAIInsightRequest
): Promise<AIInsight[]> => {
  if (!OPENAI_API_KEY) {
    console.warn('OpenAI API key not configured');
    return generateMockInsights(request.transactions);
  }

  try {
    const prompt = buildInsightPrompt(request);

    const response = await axios.post(
      OPENAI_API_URL,
      {
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are a financial advisor assistant that analyzes spending patterns and provides actionable insights. Always respond in valid JSON format.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
        response_format: { type: 'json_object' },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        timeout: 30000,
      }
    );

    const content = response.data.choices[0].message.content;
    const parsedData = JSON.parse(content);

    return parseInsightsResponse(parsedData);
  } catch (error) {
    console.error('Error generating AI insights:', error);
    // Fallback to mock insights if API fails
    return generateMockInsights(request.transactions);
  }
};

/**
 * Build the prompt for OpenAI
 */
const buildInsightPrompt = (request: OpenAIInsightRequest): string => {
  const { transactions, timeframe } = request;

  // Calculate spending by category
  const categorySpending: Record<string, number> = {};
  let totalSpending = 0;

  transactions.forEach((t) => {
    if (t.type === 'expense') {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
      totalSpending += t.amount;
    }
  });

  const topCategories = Object.entries(categorySpending)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: ((amount / totalSpending) * 100).toFixed(1),
    }));

  const prompt = `
Analyze the following ${timeframe} spending data and provide 3-5 actionable financial insights:

Total Spending: ₹${totalSpending.toFixed(2)}
Number of Transactions: ${transactions.length}

Top Spending Categories:
${topCategories.map((c) => `- ${c.category}: ₹${c.amount.toFixed(2)} (${c.percentage}%)`).join('\n')}

${request.focusAreas ? `Focus Areas: ${request.focusAreas.join(', ')}` : ''}

Please provide insights in the following JSON format:
{
  "insights": [
    {
      "type": "warning" | "info" | "success" | "tip",
      "title": "Brief title",
      "message": "Detailed actionable message",
      "category": "optional category name"
    }
  ]
}

Focus on:
1. Spending trends and anomalies
2. Category-specific recommendations
3. Potential savings opportunities
4. Budget optimization tips
5. Financial health indicators
`;

  return prompt;
};

/**
 * Parse OpenAI response into AIInsight objects
 */
const parseInsightsResponse = (data: any): AIInsight[] => {
  const insights: AIInsight[] = [];

  if (data.insights && Array.isArray(data.insights)) {
    data.insights.forEach((insight: any, index: number) => {
      insights.push({
        id: `ai-${Date.now()}-${index}`,
        type: insight.type || 'info',
        title: insight.title || 'Insight',
        message: insight.message || '',
        category: insight.category,
        generatedAt: new Date().toISOString(),
      });
    });
  }

  return insights;
};

/**
 * Generate mock insights when API is not available
 */
const generateMockInsights = (transactions: Transaction[]): AIInsight[] => {
  const insights: AIInsight[] = [];

  // Calculate total spending
  const totalSpending = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // Calculate category spending
  const categorySpending: Record<string, number> = {};
  transactions.forEach((t) => {
    if (t.type === 'expense') {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    }
  });

  // Find top category
  const topCategory = Object.entries(categorySpending).sort(([, a], [, b]) => b - a)[0];

  if (topCategory) {
    const [category, amount] = topCategory;
    const percentage = ((amount / totalSpending) * 100).toFixed(1);

    insights.push({
      id: `mock-1-${Date.now()}`,
      type: 'info',
      title: `Top Spending: ${category}`,
      message: `Your highest spending category is ${category} at ₹${amount.toFixed(2)} (${percentage}% of total spending).`,
      category,
      generatedAt: new Date().toISOString(),
    });
  }

  // Transaction frequency insight
  if (transactions.length > 0) {
    const avgPerTransaction = totalSpending / transactions.filter((t) => t.type === 'expense').length;

    insights.push({
      id: `mock-2-${Date.now()}`,
      type: 'tip',
      title: 'Transaction Pattern',
      message: `You average ₹${avgPerTransaction.toFixed(2)} per transaction. Consider setting spending limits for better control.`,
      generatedAt: new Date().toISOString(),
    });
  }

  // Savings opportunity
  if (totalSpending > 10000) {
    insights.push({
      id: `mock-3-${Date.now()}`,
      type: 'success',
      title: 'Savings Opportunity',
      message: `By reducing your top category spending by 10%, you could save ₹${((topCategory?.[1] || 0) * 0.1).toFixed(2)} this month.`,
      generatedAt: new Date().toISOString(),
    });
  }

  return insights;
};

/**
 * Get spending comparison with previous period
 */
export const getSpendingComparison = (
  currentTransactions: Transaction[],
  previousTransactions: Transaction[]
): {
  currentTotal: number;
  previousTotal: number;
  percentageChange: number;
  trend: 'up' | 'down' | 'stable';
} => {
  const currentTotal = currentTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const previousTotal = previousTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const percentageChange =
    previousTotal > 0 ? ((currentTotal - previousTotal) / previousTotal) * 100 : 0;

  let trend: 'up' | 'down' | 'stable' = 'stable';
  if (Math.abs(percentageChange) > 5) {
    trend = percentageChange > 0 ? 'up' : 'down';
  }

  return {
    currentTotal,
    previousTotal,
    percentageChange,
    trend,
  };
};

/**
 * Analyze spending by category for a given period
 */
export const analyzeCategorySpending = (
  transactions: Transaction[]
): Array<{ category: string; amount: number; count: number; percentage: number }> => {
  const categoryData: Record<string, { amount: number; count: number }> = {};
  let totalSpending = 0;

  transactions.forEach((t) => {
    if (t.type === 'expense') {
      if (!categoryData[t.category]) {
        categoryData[t.category] = { amount: 0, count: 0 };
      }
      categoryData[t.category].amount += t.amount;
      categoryData[t.category].count += 1;
      totalSpending += t.amount;
    }
  });

  return Object.entries(categoryData)
    .map(([category, data]) => ({
      category,
      amount: data.amount,
      count: data.count,
      percentage: totalSpending > 0 ? (data.amount / totalSpending) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
};
