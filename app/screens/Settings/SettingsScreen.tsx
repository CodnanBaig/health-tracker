import React from 'react';
import { ScrollView } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { requestNotificationPermissions, scheduleDailyReminder, cancelReminder } from '../../services/notifications';
import { signOut } from 'firebase/auth';
import { auth } from '../../services/firebase';

export default function SettingsScreen() {
  const [status, setStatus] = React.useState<string>('');

  const schedule = async () => {
    const granted = await requestNotificationPermissions();
    if (!granted) return setStatus('Notifications not granted');
    await scheduleDailyReminder('daily-log', 20, 0);
    setStatus('Daily reminder set at 20:00');
  };

  const cancel = async () => {
    await cancelReminder('daily-log');
    setStatus('Reminder cancelled');
  };

  const onSignOut = async () => {
    await signOut(auth);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text variant="titleMedium">Notifications</Text>
      <Button onPress={schedule} style={{ marginVertical: 4 }}>Schedule 20:00 daily</Button>
      <Button onPress={cancel} style={{ marginVertical: 4 }}>Cancel</Button>
      <Text style={{ marginVertical: 8 }}>{status}</Text>
      <Text variant="titleMedium" style={{ marginTop: 16 }}>Account</Text>
      <Button mode="contained" onPress={onSignOut} style={{ marginVertical: 8 }}>Sign out</Button>
    </ScrollView>
  );
}

