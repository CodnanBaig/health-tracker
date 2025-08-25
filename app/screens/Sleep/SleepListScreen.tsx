import React from 'react';
import { ScrollView } from 'react-native';
import { Button, List } from 'react-native-paper';
import EmptyState from '../../components/EmptyState';
import { useNavigation } from '@react-navigation/native';

export default function SleepListScreen() {
  const navigation = useNavigation<any>();
  const items: any[] = [];
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      {items.length === 0 ? (
        <EmptyState title="No sleep entries" subtitle="Track your rest" />
      ) : (
        items.map((it) => <List.Item key={it.id} title={it.title} />)
      )}
      <Button mode="contained" onPress={() => navigation.navigate('SleepEditor')} style={{ marginTop: 8 }}>
        New Sleep Entry
      </Button>
    </ScrollView>
  );
}

