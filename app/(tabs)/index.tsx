/**
 * Home Tab - Net Worth, Accounts, Crypto, Receivables
 * Modern, sleek design with real-time data
 */

import React, { useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Wallet, TrendingUp, Bitcoin, User, Plus } from 'lucide-react-native';
import { useFinanceStore } from '@/store/useFinanceStore';
import { useNetWorth } from '@/lib/hooks/useNetWorth';
import { useCryptoFetch } from '@/lib/hooks/useCryptoFetch';
import { getTheme } from '@/theme';
import { Card, Text } from '@/components/ui';
import { formatCurrency, formatCompactCurrency, getGreeting } from '@/lib/utils/format';

export default function HomeScreen() {
  const { isDarkMode, userPreferences } = useFinanceStore();
  const theme = getTheme(isDarkMode);
  const {
    netWorth,
    totalAssets,
    accounts,
    crypto,
    investments,
    receivables,
    monthlySpending,
    yearlySpending,
  } = useNetWorth();

  const { refetch: refetchCrypto, isLoading: cryptoLoading } = useCryptoFetch();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchCrypto();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text variant="caption" color="muted">
              {getGreeting()}
            </Text>
            <Text variant="h2" weight="bold">
              {userPreferences.userName} 👋
            </Text>
          </View>

          <Pressable
            style={[
              styles.profileButton,
              { backgroundColor: theme.colors.secondary, borderRadius: theme.borderRadius.full },
            ]}
          >
            <User size={24} color={theme.colors.foreground} />
          </Pressable>
        </View>

        {/* Net Worth Card */}
        <Card variant="elevated" style={styles.netWorthCard}>
          <Text variant="caption" color="muted" style={styles.cardLabel}>
            NET WORTH
          </Text>
          <Text variant="h1" weight="bold" style={styles.netWorthAmount}>
            {formatCurrency(netWorth, userPreferences.currency)}
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text variant="caption" color="muted">
                Monthly Spend
              </Text>
              <Text variant="body" weight="semibold" color="destructive">
                {formatCompactCurrency(monthlySpending, userPreferences.currency)}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

            <View style={styles.statItem}>
              <Text variant="caption" color="muted">
                Yearly Spend
              </Text>
              <Text variant="body" weight="semibold" color="destructive">
                {formatCompactCurrency(yearlySpending, userPreferences.currency)}
              </Text>
            </View>
          </View>
        </Card>

        {/* Accounts Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="h4" weight="semibold">
              Accounts
            </Text>
            <Pressable>
              <Plus size={24} color={theme.colors.primary} />
            </Pressable>
          </View>

          {accounts.filter(acc => acc.isActive).length === 0 ? (
            <Card>
              <Text variant="body" color="muted" align="center">
                No accounts added yet
              </Text>
            </Card>
          ) : (
            accounts
              .filter((acc) => acc.isActive)
              .map((account) => (
                <Card
                  key={account.id}
                  variant="outlined"
                  style={styles.accountCard}
                  onPress={() => {}}
                >
                  <View style={styles.accountRow}>
                    <View
                      style={[
                        styles.accountIcon,
                        {
                          backgroundColor: account.color || theme.colors.primary,
                          borderRadius: theme.borderRadius.md,
                        },
                      ]}
                    >
                      <Wallet size={20} color="#FFFFFF" />
                    </View>

                    <View style={styles.accountInfo}>
                      <Text variant="body" weight="semibold">
                        {account.name}
                      </Text>
                      {account.bankName && (
                        <Text variant="caption" color="muted">
                          {account.bankName}
                        </Text>
                      )}
                    </View>

                    <Text variant="body" weight="bold">
                      {formatCurrency(account.balance, account.currency)}
                    </Text>
                  </View>
                </Card>
              ))
          )}
        </View>

        {/* Crypto Section */}
        {crypto.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text variant="h4" weight="semibold">
                Crypto Assets
              </Text>
              <Pressable>
                <Plus size={24} color={theme.colors.primary} />
              </Pressable>
            </View>

            {crypto.map((asset) => (
              <Card key={asset.id} variant="outlined" style={styles.accountCard}>
                <View style={styles.accountRow}>
                  <View
                    style={[
                      styles.accountIcon,
                      {
                        backgroundColor: theme.colors.chart4,
                        borderRadius: theme.borderRadius.md,
                      },
                    ]}
                  >
                    <Bitcoin size={20} color="#FFFFFF" />
                  </View>

                  <View style={styles.accountInfo}>
                    <Text variant="body" weight="semibold">
                      {asset.name}
                    </Text>
                    <Text variant="caption" color="muted">
                      {asset.amount} {asset.symbol.toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.cryptoValue}>
                    <Text variant="body" weight="bold">
                      {formatCurrency(asset.totalValue || 0, userPreferences.currency)}
                    </Text>
                    {asset.currentPrice && (
                      <Text variant="caption" color="muted" align="right">
                        @ {formatCurrency(asset.currentPrice, userPreferences.currency)}
                      </Text>
                    )}
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}

        {/* Investments Section */}
        {investments.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text variant="h4" weight="semibold">
                Other Investments
              </Text>
              <Pressable>
                <Plus size={24} color={theme.colors.primary} />
              </Pressable>
            </View>

            {investments.map((investment) => (
              <Card key={investment.id} variant="outlined" style={styles.accountCard}>
                <View style={styles.accountRow}>
                  <View
                    style={[
                      styles.accountIcon,
                      {
                        backgroundColor: theme.colors.chart2,
                        borderRadius: theme.borderRadius.md,
                      },
                    ]}
                  >
                    <TrendingUp size={20} color="#FFFFFF" />
                  </View>

                  <View style={styles.accountInfo}>
                    <Text variant="body" weight="semibold">
                      {investment.name}
                    </Text>
                    <Text variant="caption" color="muted">
                      {investment.type}
                    </Text>
                  </View>

                  <Text variant="body" weight="bold">
                    {formatCurrency(investment.amount, investment.currency)}
                  </Text>
                </View>
              </Card>
            ))}
          </View>
        )}

        {/* Receivables Section */}
        {receivables.filter((r) => !r.isPaid).length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text variant="h4" weight="semibold">
                Receivables
              </Text>
              <Pressable>
                <Plus size={24} color={theme.colors.primary} />
              </Pressable>
            </View>

            {receivables
              .filter((r) => !r.isPaid)
              .map((receivable) => (
                <Card key={receivable.id} variant="outlined" style={styles.accountCard}>
                  <View style={styles.accountRow}>
                    <View
                      style={[
                        styles.accountIcon,
                        {
                          backgroundColor: theme.colors.chart5,
                          borderRadius: theme.borderRadius.md,
                        },
                      ]}
                    >
                      <User size={20} color="#FFFFFF" />
                    </View>

                    <View style={styles.accountInfo}>
                      <Text variant="body" weight="semibold">
                        {receivable.fromPerson}
                      </Text>
                      {receivable.notes && (
                        <Text variant="caption" color="muted" numberOfLines={1}>
                          {receivable.notes}
                        </Text>
                      )}
                    </View>

                    <Text variant="body" weight="bold" color="success">
                      {formatCurrency(receivable.amount, receivable.currency)}
                    </Text>
                  </View>
                </Card>
              ))}
          </View>
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  profileButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  netWorthCard: {
    marginBottom: 24,
  },
  cardLabel: {
    marginBottom: 8,
  },
  netWorthAmount: {
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  accountCard: {
    marginBottom: 12,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  accountInfo: {
    flex: 1,
  },
  cryptoValue: {
    alignItems: 'flex-end',
  },
});
