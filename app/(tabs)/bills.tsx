/**
 * Bills & Recurring Tab - Bill Management with Reminders
 * Track and manage recurring bills and payments
 */

import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Calendar, Bell, Check, AlertCircle } from 'lucide-react-native';
import { useFinanceStore } from '@/store/useFinanceStore';
import { getTheme } from '@/theme';
import { Card, Text, Button } from '@/components/ui';
import { formatCurrency, formatDate } from '@/lib/utils/format';
import { Bill } from '@/types';
import { differenceInDays, parseISO } from 'date-fns';

export default function BillsScreen() {
  const { isDarkMode, bills, userPreferences, getUpcomingBills, markBillAsPaid } =
    useFinanceStore();
  const theme = getTheme(isDarkMode);

  const [showPaid, setShowPaid] = useState(false);

  const upcomingBills = getUpcomingBills();
  const displayedBills = showPaid ? bills : bills.filter((b) => !b.isPaid && b.isActive);

  const getDaysUntilDue = (dueDate: string): number => {
    return differenceInDays(parseISO(dueDate), new Date());
  };

  const getUrgencyColor = (daysUntil: number): 'destructive' | 'warning' | 'muted' => {
    if (daysUntil < 0) return 'destructive'; // Overdue
    if (daysUntil <= 3) return 'destructive';
    if (daysUntil <= 7) return 'warning';
    return 'muted';
  };

  const getUrgencyBg = (daysUntil: number): string => {
    if (daysUntil < 0) return theme.colors.destructive + '20';
    if (daysUntil <= 3) return theme.colors.destructive + '20';
    if (daysUntil <= 7) return theme.colors.warning + '20';
    return theme.colors.secondary;
  };

  const renderBill = ({ item }: { item: Bill }) => {
    const daysUntil = getDaysUntilDue(item.nextDueDate);
    const urgencyColor = getUrgencyColor(daysUntil);
    const urgencyBg = getUrgencyBg(daysUntil);

    return (
      <Card variant="outlined" style={styles.billCard} onPress={() => {}}>
        <View style={styles.billRow}>
          <View
            style={[
              styles.billIcon,
              {
                backgroundColor: item.isPaid ? theme.colors.success + '20' : urgencyBg,
                borderRadius: theme.borderRadius.md,
              },
            ]}
          >
            {item.isPaid ? (
              <Check size={20} color={theme.colors.success} />
            ) : daysUntil < 0 ? (
              <AlertCircle size={20} color={theme.colors.destructive} />
            ) : (
              <Calendar size={20} color={theme.colors.foreground} />
            )}
          </View>

          <View style={styles.billInfo}>
            <Text variant="body" weight="semibold">
              {item.name}
            </Text>
            <Text variant="caption" color="muted">
              {item.category} • {item.frequency}
            </Text>

            <View style={styles.dueRow}>
              {item.isPaid ? (
                <Text variant="caption" color="success">
                  Paid on {formatDate(item.lastPaidDate!)}
                </Text>
              ) : (
                <>
                  <Text variant="caption" color={urgencyColor}>
                    {daysUntil < 0
                      ? `Overdue by ${Math.abs(daysUntil)} day${Math.abs(daysUntil) !== 1 ? 's' : ''}`
                      : daysUntil === 0
                      ? 'Due today'
                      : `Due in ${daysUntil} day${daysUntil !== 1 ? 's' : ''}`}
                  </Text>
                  {item.notificationEnabled && (
                    <Bell size={12} color={theme.colors.mutedForeground} style={styles.bellIcon} />
                  )}
                </>
              )}
            </View>
          </View>

          <View style={styles.billAmount}>
            <Text variant="body" weight="bold">
              {formatCurrency(item.amount, item.currency, false)}
            </Text>
            <Text variant="caption" color="muted" align="right">
              {formatDate(item.nextDueDate, 'MMM dd')}
            </Text>
          </View>
        </View>

        {!item.isPaid && (
          <Button
            variant="outline"
            size="sm"
            onPress={() => markBillAsPaid(item.id)}
            style={styles.markPaidButton}
          >
            Mark as Paid
          </Button>
        )}
      </Card>
    );
  };

  // Calculate total upcoming bills
  const totalUpcoming = upcomingBills
    .filter((b) => !b.isPaid)
    .reduce((sum, b) => sum + b.amount, 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h2" weight="bold">
          Bills & Recurring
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

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Upcoming Summary */}
        {upcomingBills.length > 0 && (
          <Card variant="elevated" style={styles.summaryCard}>
            <Text variant="caption" color="muted" style={styles.cardLabel}>
              UPCOMING BILLS (30 DAYS)
            </Text>

            <Text variant="h2" weight="bold" style={styles.summaryAmount}>
              {formatCurrency(totalUpcoming, userPreferences.currency)}
            </Text>

            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <Text variant="body" weight="bold">
                  {upcomingBills.filter((b) => !b.isPaid).length}
                </Text>
                <Text variant="caption" color="muted">
                  Pending
                </Text>
              </View>

              <View style={styles.summaryItem}>
                <Text variant="body" weight="bold" color="destructive">
                  {upcomingBills.filter((b) => !b.isPaid && getDaysUntilDue(b.nextDueDate) <= 3).length}
                </Text>
                <Text variant="caption" color="muted">
                  Urgent
                </Text>
              </View>

              <View style={styles.summaryItem}>
                <Text variant="body" weight="bold" color="success">
                  {upcomingBills.filter((b) => b.isPaid).length}
                </Text>
                <Text variant="caption" color="muted">
                  Paid
                </Text>
              </View>
            </View>
          </Card>
        )}

        {/* Filter Toggle */}
        <View style={styles.filterContainer}>
          <Pressable
            style={[
              styles.filterButton,
              {
                backgroundColor: !showPaid ? theme.colors.primary : theme.colors.secondary,
                borderRadius: theme.borderRadius.full,
              },
            ]}
            onPress={() => setShowPaid(false)}
          >
            <Text
              variant="caption"
              weight="semibold"
              style={{
                color: !showPaid ? theme.colors.primaryForeground : theme.colors.foreground,
              }}
            >
              Active
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.filterButton,
              {
                backgroundColor: showPaid ? theme.colors.primary : theme.colors.secondary,
                borderRadius: theme.borderRadius.full,
              },
            ]}
            onPress={() => setShowPaid(true)}
          >
            <Text
              variant="caption"
              weight="semibold"
              style={{
                color: showPaid ? theme.colors.primaryForeground : theme.colors.foreground,
              }}
            >
              All Bills
            </Text>
          </Pressable>
        </View>

        {/* Bills List */}
        {displayedBills.length === 0 ? (
          <Card>
            <Text variant="body" color="muted" align="center">
              No bills to display. Add your first bill!
            </Text>
          </Card>
        ) : (
          <View style={styles.billsList}>
            {displayedBills
              .sort((a, b) => {
                // Sort by due date, unpaid first
                if (a.isPaid !== b.isPaid) return a.isPaid ? 1 : -1;
                return (
                  new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime()
                );
              })
              .map((bill) => (
                <React.Fragment key={bill.id}>{renderBill({ item: bill })}</React.Fragment>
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  summaryCard: {
    marginBottom: 24,
  },
  cardLabel: {
    marginBottom: 8,
  },
  summaryAmount: {
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  billsList: {
    gap: 12,
  },
  billCard: {
    marginBottom: 0,
  },
  billRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  billIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  billInfo: {
    flex: 1,
  },
  dueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  bellIcon: {
    marginLeft: 4,
  },
  billAmount: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  markPaidButton: {
    marginTop: 12,
  },
});
