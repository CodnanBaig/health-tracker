import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function requestNotificationPermissions() {
  const { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') {
    const { status: newStatus } = await Notifications.requestPermissionsAsync();
    return newStatus === 'granted';
  }
  return true;
}

export async function scheduleDailyReminder(identifier: string, hour: number, minute: number) {
  await Notifications.cancelScheduledNotificationAsync(identifier).catch(() => undefined);
  return Notifications.scheduleNotificationAsync({
    identifier,
    content: {
      title: 'FitMind reminder',
      body: 'Log your workout, meals, or sleep today.'
    },
    trigger: Platform.select({
      ios: { repeats: true, hour, minute, type: Notifications.SchedulableTriggerInputTypes.DAILY },
      android: { hour, minute, repeats: true }
    }) as any
  });
}

export async function cancelReminder(identifier: string) {
  await Notifications.cancelScheduledNotificationAsync(identifier).catch(() => undefined);
}

