/**
 * Insights Tab - AI-Powered Analytics and Graphs
 * Visual spending analysis with OpenAI integration
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrendingUp, Sparkles, PieChart, AlertCircle } from 'lucide-react-native';
import { useFinanceStore } from '@/store/useFinanceStore';
import { getTheme } from '@/theme';
import { Card, Text, Button } from '@/components/ui';
import { formatCurrency, formatPercentage } from '@/lib/utils/format';
import { TransactionType, AIInsight } from '@/types';
import { generateInsights, analyzeCategorySpending, getSpendingComparison } from '@/lib/api/openai';
import { startOfMonth, endOfMonth, subMonths } from 'date-fns';

const { width } = Dimensions.get('window');

export default function InsightsScreen() {
  const { isDarkMode, transactions, userPreferences } = useFinanceStore();
  const theme = getTheme(isDarkMode);

  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'year'>('month');

  // Calculate current month transactions
  const currentMonthTransactions = useMemo(() => {
    const start = startOfMonth(new Date()).toISOString();
    const end = endOfMonth(new Date()).toISOString();
    return transactions.filter((t) => t.date >= start && t.date <= end);
  }, [transactions]);

  // Calculate previous month transactions
  const previousMonthTransactions = useMemo(() => {
    const prevMonth = subMonths(new Date(), 1);
    const start = startOfMonth(prevMonth).toISOString();
    const end = endOfMonth(prevMonth).toISOString();
    return transactions.filter((t) => t.date >= start && t.date <= end);
  }, [transactions]);

  // Spending comparison
  const spendingComparison = useMemo(() => {
    return getSpendingComparison(currentMonthTransactions, previousMonthTransactions);
  }, [currentMonthTransactions, previousMonthTransactions]);

  // Category analysis
  const categoryData = useMemo(() => {
    return analyzeCategorySpending(currentMonthTransactions);
  }, [currentMonthTransactions]);

  // Generate AI insights
  const handleGenerateInsights = async () => {
    setLoadingInsights(true);
    try {
      const insights = await generateInsights({
        transactions: currentMonthTransactions,
        timeframe: 'monthly',
      });
      setAiInsights(insights);
    } catch (error) {
      console.error('Failed to generate insights:', error);
    } finally {
      setLoadingInsights(false);
    }
  };

  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'warning':
        return <AlertCircle size={20} color={theme.colors.warning} />;
      case 'info':
        return <TrendingUp size={20} color={theme.colors.info} />;
      case 'success':
        return <Sparkles size={20} color={theme.colors.success} />;
      case 'tip':
        return <PieChart size={20} color={theme.colors.chart5} />;
    }
  };

  const getInsightColor = (type: AIInsight['type']): 'warning' | 'info' | 'success' => {
    switch (type) {
      case 'warning':
        return 'warning';
      case 'success':
        return 'success';
      default:
        return 'info';
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="h2" weight="bold">
            Insights
          </Text>
        </View>

        {/* Spending Overview */}
        <Card variant="elevated" style={styles.overviewCard}>
          <Text variant="caption" color="muted" style={styles.cardLabel}>
            THIS MONTH'S SPENDING
          </Text>

          <Text variant="h1" weight="bold" style={styles.totalAmount}>
            {formatCurrency(spendingComparison.currentTotal, userPreferences.currency)}
          </Text>

          <View style={styles.comparisonRow}>
            <Text
              variant="body"
              color={spendingComparison.trend === 'up' ? 'destructive' : 'success'}
              weight="semibold"
            >
              {formatPercentage(Math.abs(spendingComparison.percentageChange))}
            </Text>
            <Text variant="caption" color="muted">
              {' '}vs last month
            </Text>
          </View>

          <View
            style={[
              styles.trendIndicator,
              {
                backgroundColor:
                  spendingComparison.trend === 'up'
                    ? theme.colors.destructive + '20'
                    : theme.colors.success + '20',
                borderRadius: theme.borderRadius.md,
              },
            ]}
          >
            <Text
              variant="caption"
              weight="medium"
              color={spendingComparison.trend === 'up' ? 'destructive' : 'success'}
            >
              {spendingComparison.trend === 'up'
                ? '📈 Spending increased'
                : '📉 Spending decreased'}
            </Text>
          </View>
        </Card>

        {/* Category Breakdown */}
        <View style={styles.section}>
          <Text variant="h4" weight="semibold" style={styles.sectionTitle}>
            Top Categories
          </Text>

          {categoryData.slice(0, 5).map((category, index) => (
            <Card key={category.category} variant="outlined" style={styles.categoryCard}>
              <View style={styles.categoryRow}>
                <View style={styles.categoryInfo}>
                  <Text variant="body" weight="semibold">
                    {category.category}
                  </Text>
                  <Text variant="caption" color="muted">
                    {category.count} transaction{category.count !== 1 ? 's' : ''}
                  </Text>
                </View>

                <View style={styles.categoryAmount}>
                  <Text variant="body" weight="bold">
                    {formatCurrency(category.amount, userPreferences.currency, false)}
                  </Text>
                  <Text variant="caption" color="muted" align="right">
                    {category.percentage.toFixed(1)}%
                  </Text>
                </View>
              </View>

              {/* Progress Bar */}
              <View
                style={[
                  styles.progressBarBackground,
                  {
                    backgroundColor: theme.colors.secondary,
                    borderRadius: theme.borderRadius.full,
                  },
                ]}
              >
                <View
                  style={[
                    styles.progressBar,
                    {
                      width: `${category.percentage}%`,
                      backgroundColor: theme.colors.chart1,
                      borderRadius: theme.borderRadius.full,
                    },
                  ]}
                />
              </View>
            </Card>
          ))}

          {categoryData.length === 0 && (
            <Card>
              <Text variant="body" color="muted" align="center">
                No spending data for this month
              </Text>
            </Card>
          )}
        </View>

        {/* AI Insights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="h4" weight="semibold">
              AI-Powered Insights
            </Text>
            <Sparkles size={20} color={theme.colors.chart5} />
          </View>

          {aiInsights.length === 0 ? (
            <Card variant="outlined">
              <Text variant="body" color="muted" align="center" style={styles.emptyText}>
                Get personalized financial insights powered by AI
              </Text>
              <Button
                onPress={handleGenerateInsights}
                loading={loadingInsights}
                style={styles.generateButton}
              >
                Generate Insights
              </Button>
            </Card>
          ) : (
            <>
              {aiInsights.map((insight) => (
                <Card key={insight.id} variant="outlined" style={styles.insightCard}>
                  <View style={styles.insightHeader}>
                    <View
                      style={[
                        styles.insightIcon,
                        {
                          backgroundColor:
                            insight.type === 'warning'
                              ? theme.colors.warning + '20'
                              : insight.type === 'success'
                              ? theme.colors.success + '20'
                              : theme.colors.info + '20',
                          borderRadius: theme.borderRadius.md,
                        },
                      ]}
                    >
                      {getInsightIcon(insight.type)}
                    </View>

                    <View style={styles.insightTitleContainer}>
                      <Text variant="body" weight="semibold">
                        {insight.title}
                      </Text>
                    </View>
                  </View>

                  <Text variant="body" color="muted" style={styles.insightMessage}>
                    {insight.message}
                  </Text>
                </Card>
              ))}

              <Button
                onPress={handleGenerateInsights}
                variant="outline"
                loading={loadingInsights}
                style={styles.refreshButton}
              >
                Refresh Insights
              </Button>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  overviewCard: {
    marginBottom: 24,
  },
  cardLabel: {
    marginBottom: 8,
  },
  totalAmount: {
    marginBottom: 8,
  },
  comparisonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  trendIndicator: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  categoryCard: {
    marginBottom: 12,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryAmount: {
    alignItems: 'flex-end',
  },
  progressBarBackground: {
    height: 6,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
  },
  emptyText: {
    marginBottom: 16,
  },
  generateButton: {
    marginTop: 8,
  },
  insightCard: {
    marginBottom: 12,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  insightIcon: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  insightTitleContainer: {
    flex: 1,
  },
  insightMessage: {
    lineHeight: 20,
  },
  refreshButton: {
    marginTop: 8,
  },
});
