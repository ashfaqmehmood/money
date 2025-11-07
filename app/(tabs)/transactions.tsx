/**
 * Transactions Tab - CRUD, Filtering, Auto-tagging
 * Comprehensive transaction management
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Search, Filter, ArrowUpRight, ArrowDownRight, ArrowRightLeft } from 'lucide-react-native';
import { useFinanceStore } from '@/store/useFinanceStore';
import { getTheme } from '@/theme';
import { Card, Text, Input, Button } from '@/components/ui';
import { formatCurrency, formatRelativeDate } from '@/lib/utils/format';
import { Transaction, TransactionType } from '@/types';

export default function TransactionsScreen() {
  const { isDarkMode, transactions, userPreferences } = useFinanceStore();
  const theme = getTheme(isDarkMode);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<TransactionType | 'all'>('all');

  // Filter and search transactions
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        // Type filter
        if (filterType !== 'all' && t.type !== filterType) return false;

        // Search filter
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          return (
            t.description.toLowerCase().includes(query) ||
            t.category.toLowerCase().includes(query) ||
            t.tags.some((tag) => tag.toLowerCase().includes(query))
          );
        }

        return true;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, filterType, searchQuery]);

  const getTransactionIcon = (type: TransactionType) => {
    switch (type) {
      case TransactionType.INCOME:
        return <ArrowDownRight size={20} color={theme.colors.success} />;
      case TransactionType.EXPENSE:
        return <ArrowUpRight size={20} color={theme.colors.destructive} />;
      case TransactionType.TRANSFER:
        return <ArrowRightLeft size={20} color={theme.colors.info} />;
    }
  };

  const getTransactionColor = (type: TransactionType): 'success' | 'destructive' | 'info' => {
    switch (type) {
      case TransactionType.INCOME:
        return 'success';
      case TransactionType.EXPENSE:
        return 'destructive';
      case TransactionType.TRANSFER:
        return 'info';
    }
  };

  const renderTransaction = ({ item }: { item: Transaction }) => {
    const account = useFinanceStore.getState().accounts.find((a) => a.id === item.accountId);

    return (
      <Card variant="outlined" style={styles.transactionCard} onPress={() => {}}>
        <View style={styles.transactionRow}>
          <View
            style={[
              styles.transactionIcon,
              {
                backgroundColor:
                  item.type === TransactionType.INCOME
                    ? theme.colors.success + '20'
                    : item.type === TransactionType.EXPENSE
                    ? theme.colors.destructive + '20'
                    : theme.colors.info + '20',
                borderRadius: theme.borderRadius.md,
              },
            ]}
          >
            {getTransactionIcon(item.type)}
          </View>

          <View style={styles.transactionInfo}>
            <Text variant="body" weight="semibold" numberOfLines={1}>
              {item.description || item.category}
            </Text>
            <View style={styles.metaRow}>
              <Text variant="caption" color="muted">
                {item.category}
              </Text>
              {account && (
                <>
                  <Text variant="caption" color="muted">
                    {' • '}
                  </Text>
                  <Text variant="caption" color="muted">
                    {account.name}
                  </Text>
                </>
              )}
            </View>
            <Text variant="caption" color="muted">
              {formatRelativeDate(item.date)}
            </Text>
          </View>

          <View style={styles.transactionAmount}>
            <Text
              variant="body"
              weight="bold"
              color={getTransactionColor(item.type)}
              align="right"
            >
              {item.type === TransactionType.INCOME ? '+' : item.type === TransactionType.EXPENSE ? '-' : ''}
              {formatCurrency(item.amount, userPreferences.currency, false)}
            </Text>
          </View>
        </View>

        {/* Tags */}
        {item.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {item.tags.slice(0, 3).map((tag, index) => (
              <View
                key={index}
                style={[
                  styles.tag,
                  {
                    backgroundColor: theme.colors.secondary,
                    borderRadius: theme.borderRadius.sm,
                  },
                ]}
              >
                <Text variant="caption" color="muted">
                  {tag}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Card>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h2" weight="bold">
          Transactions
        </Text>

        <Pressable
          style={[
            styles.addButton,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.borderRadius.full,
            },
          ]}
        >
          <Plus size={24} color={theme.colors.primaryForeground} />
        </Pressable>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Input
          placeholder="Search transactions..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Search size={20} color={theme.colors.mutedForeground} />}
        />
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Pressable
            style={[
              styles.filterTab,
              {
                backgroundColor:
                  filterType === 'all' ? theme.colors.primary : theme.colors.secondary,
                borderRadius: theme.borderRadius.full,
              },
            ]}
            onPress={() => setFilterType('all')}
          >
            <Text
              variant="caption"
              weight="semibold"
              color={filterType === 'all' ? undefined : 'muted'}
              style={{
                color:
                  filterType === 'all'
                    ? theme.colors.primaryForeground
                    : theme.colors.foreground,
              }}
            >
              All
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.filterTab,
              {
                backgroundColor:
                  filterType === TransactionType.INCOME
                    ? theme.colors.success
                    : theme.colors.secondary,
                borderRadius: theme.borderRadius.full,
              },
            ]}
            onPress={() => setFilterType(TransactionType.INCOME)}
          >
            <Text
              variant="caption"
              weight="semibold"
              style={{
                color:
                  filterType === TransactionType.INCOME
                    ? theme.colors.successForeground
                    : theme.colors.foreground,
              }}
            >
              Income
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.filterTab,
              {
                backgroundColor:
                  filterType === TransactionType.EXPENSE
                    ? theme.colors.destructive
                    : theme.colors.secondary,
                borderRadius: theme.borderRadius.full,
              },
            ]}
            onPress={() => setFilterType(TransactionType.EXPENSE)}
          >
            <Text
              variant="caption"
              weight="semibold"
              style={{
                color:
                  filterType === TransactionType.EXPENSE
                    ? theme.colors.destructiveForeground
                    : theme.colors.foreground,
              }}
            >
              Expenses
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.filterTab,
              {
                backgroundColor:
                  filterType === TransactionType.TRANSFER
                    ? theme.colors.info
                    : theme.colors.secondary,
                borderRadius: theme.borderRadius.full,
              },
            ]}
            onPress={() => setFilterType(TransactionType.TRANSFER)}
          >
            <Text
              variant="caption"
              weight="semibold"
              style={{
                color:
                  filterType === TransactionType.TRANSFER
                    ? theme.colors.infoForeground
                    : theme.colors.foreground,
              }}
            >
              Transfers
            </Text>
          </Pressable>
        </ScrollView>
      </View>

      {/* Transaction List */}
      {filteredTransactions.length === 0 ? (
        <View style={styles.emptyState}>
          <Text variant="body" color="muted" align="center">
            {searchQuery || filterType !== 'all'
              ? 'No transactions match your filters'
              : 'No transactions yet. Add your first transaction!'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTransactions}
          renderItem={renderTransaction}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  addButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  transactionCard: {
    marginBottom: 12,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  transactionAmount: {
    marginLeft: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    marginTop: 12,
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 4,
    marginBottom: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
});
