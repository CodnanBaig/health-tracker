import React from 'react';
import { ScrollView } from 'react-native';
import { Button, List } from 'react-native-paper';
import EmptyState from '../../components/EmptyState';
import { useNavigation } from '@react-navigation/native';

export default function WorkoutListScreen() {
  const navigation = useNavigation<any>();
  const items: any[] = [];
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      {items.length === 0 ? (
        <EmptyState title="No workouts yet" subtitle="Log your first session" />
      ) : (
        items.map((it) => <List.Item key={it.id} title={it.title} />)
      )}
      <Button mode="contained" onPress={() => navigation.navigate('WorkoutEditor')} style={{ marginTop: 8 }}>
        New Workout
      </Button>
    </ScrollView>
  );
}

