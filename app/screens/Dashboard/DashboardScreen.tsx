import React from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import ChartCard from '../../components/ChartCard';
import StatCard from '../../components/StatCard';
import { useWeeklySummary } from '../../hooks/useWeeklySummary';
import { useNavigation } from '@react-navigation/native';

export default function DashboardScreen() {
  const { workouts, calories } = useWeeklySummary();
  const navigation = useNavigation<any>();

  const workoutsDone = workouts.filter((w) => w.minutes > 0).length;
  const totalMinutes = workouts.reduce((s, w) => s + w.minutes, 0);
  const totalCalories = calories.reduce((s, c) => s + c.calories, 0);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text variant="headlineSmall" style={{ marginBottom: 8 }}>Your week</Text>
      <View>
        <StatCard label="Workouts" value={workoutsDone} />
        <StatCard label="Minutes" value={totalMinutes} />
        <StatCard label="Calories" value={totalCalories} />
      </View>
      <ChartCard title="Workout minutes (7d)" data={workouts.map((w, i) => ({ x: i + 1, y: w.minutes }))} />
      <ChartCard title="Calories (7d)" data={calories.map((c, i) => ({ x: i + 1, y: c.calories }))} />
      <Button mode="contained" onPress={() => navigation.navigate('Coach')} style={{ marginTop: 8 }}>AI Coach</Button>
    </ScrollView>
  );
}

