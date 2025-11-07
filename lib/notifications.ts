/**
 * Expo Notifications Service
 * Handle bill reminders and scheduled notifications
 */

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Bill } from '@/types';
import { differenceInDays, parseISO, subDays } from 'date-fns';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Request notification permissions
 */
export const requestNotificationPermissions = async (): Promise<boolean> => {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.warn('Notification permissions not granted');
    return false;
  }

  // Configure Android notification channel
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('bills', {
      name: 'Bill Reminders',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return true;
};

/**
 * Schedule notification for a bill
 */
export const scheduleBillReminder = async (bill: Bill): Promise<string | null> => {
  if (!bill.notificationEnabled || !bill.isActive) {
    return null;
  }

  try {
    const dueDate = parseISO(bill.nextDueDate);
    const reminderDate = subDays(dueDate, bill.notificationDaysBefore);
    const now = new Date();

    // Only schedule if reminder date is in the future
    if (reminderDate <= now) {
      return null;
    }

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: '💰 Bill Reminder',
        body: `${bill.name} is due in ${bill.notificationDaysBefore} day${bill.notificationDaysBefore !== 1 ? 's' : ''}`,
        data: {
          billId: bill.id,
          type: 'bill_reminder',
        },
        sound: true,
      },
      trigger: {
        date: reminderDate,
        channelId: Platform.OS === 'android' ? 'bills' : undefined,
      },
    });

    return notificationId;
  } catch (error) {
    console.error('Failed to schedule bill reminder:', error);
    return null;
  }
};

/**
 * Cancel a scheduled notification
 */
export const cancelNotification = async (notificationId: string): Promise<void> => {
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch (error) {
    console.error('Failed to cancel notification:', error);
  }
};

/**
 * Cancel all bill notifications
 */
export const cancelAllBillNotifications = async (): Promise<void> => {
  try {
    const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();

    for (const notification of scheduledNotifications) {
      if (notification.content.data?.type === 'bill_reminder') {
        await Notifications.cancelScheduledNotificationAsync(notification.identifier);
      }
    }
  } catch (error) {
    console.error('Failed to cancel all bill notifications:', error);
  }
};

/**
 * Reschedule all bill notifications
 */
export const rescheduleBillNotifications = async (bills: Bill[]): Promise<void> => {
  // Cancel existing bill notifications
  await cancelAllBillNotifications();

  // Schedule new notifications
  const activeBills = bills.filter((b) => b.isActive && !b.isPaid && b.notificationEnabled);

  for (const bill of activeBills) {
    await scheduleBillReminder(bill);
  }
};

/**
 * Send immediate notification (for testing)
 */
export const sendTestNotification = async (): Promise<void> => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '💰 Money App',
      body: 'Notifications are working!',
      data: { type: 'test' },
    },
    trigger: {
      seconds: 1,
    },
  });
};

/**
 * Get notification badge count
 */
export const getBadgeCount = async (): Promise<number> => {
  return await Notifications.getBadgeCountAsync();
};

/**
 * Set notification badge count
 */
export const setBadgeCount = async (count: number): Promise<void> => {
  await Notifications.setBadgeCountAsync(count);
};

/**
 * Clear all notifications
 */
export const clearAllNotifications = async (): Promise<void> => {
  await Notifications.dismissAllNotificationsAsync();
  await setBadgeCount(0);
};
