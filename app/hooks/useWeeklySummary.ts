import { useMemo } from 'react';
import { rangeLastNDates } from '../utils/date';

export function useWeeklySummary() {
  const days = rangeLastNDates(7);
  // TODO: wire with Firestore queries
  const workouts = useMemo(() => days.map((d) => ({ date: d, minutes: Math.round(Math.random() * 60) })), [days]);
  const calories = useMemo(() => days.map((d) => ({ date: d, calories: Math.round(1500 + Math.random() * 800) })), [days]);
  const sleep = useMemo(() => days.map((d) => ({ date: d, hours: Math.round(6 + Math.random() * 3) })), [days]);
  return { days, workouts, calories, sleep };
}

