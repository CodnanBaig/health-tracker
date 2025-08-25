import { MealEntry, MealItemSchema, WorkoutSession } from './schema';

export function calculateTotalVolume(session: Pick<WorkoutSession, 'exercises'>): number {
  return session.exercises.reduce((sum, ex) => {
    const vol = ex.sets.reduce((s, st) => s + (st.weightKg ?? 0) * (st.reps ?? 0), 0);
    return sum + vol;
  }, 0);
}

export function calculateMealTotals(items: { calories: number; protein: number; carbs: number; fat: number; qty?: number }[]) {
  return items.reduce(
    (t, it) => ({
      calories: t.calories + it.calories * (it.qty ?? 1),
      protein: t.protein + it.protein * (it.qty ?? 1),
      carbs: t.carbs + it.carbs * (it.qty ?? 1),
      fat: t.fat + it.fat * (it.qty ?? 1)
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

export function calculateSleepDurationMin(asleepAt: string, awakeAt: string): number {
  const a = new Date(asleepAt).getTime();
  const b = new Date(awakeAt).getTime();
  const diff = Math.max(0, b - a);
  return Math.round(diff / 60000);
}

