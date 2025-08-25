import { calculateTotalVolume, calculateMealTotals, calculateSleepDurationMin } from '../../app/utils/calc';

describe('calculateTotalVolume', () => {
  it('sums reps * weight across sets', () => {
    const vol = calculateTotalVolume({
      exercises: [
        { name: 'Squat', sets: [{ reps: 5, weightKg: 100 }] },
        { name: 'Bench', sets: [{ reps: 5, weightKg: 60 }, { reps: 5, weightKg: 60 }] }
      ]
    } as any);
    expect(vol).toBe(5 * 100 + 5 * 60 + 5 * 60);
  });
  it('handles empty', () => {
    const vol = calculateTotalVolume({ exercises: [] } as any);
    expect(vol).toBe(0);
  });
});

describe('calculateMealTotals', () => {
  it('sums macro totals with qty', () => {
    const totals = calculateMealTotals([
      { calories: 100, protein: 10, carbs: 10, fat: 5, qty: 2 },
      { calories: 50, protein: 5, carbs: 5, fat: 2 }
    ]);
    expect(totals).toEqual({ calories: 250, protein: 25, carbs: 25, fat: 12 });
  });
  it('handles empty', () => {
    expect(calculateMealTotals([])).toEqual({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  });
});

describe('calculateSleepDurationMin', () => {
  it('computes positive duration', () => {
    const a = new Date('2023-01-01T23:00:00Z').toISOString();
    const b = new Date('2023-01-02T07:00:00Z').toISOString();
    expect(calculateSleepDurationMin(a, b)).toBe(480);
  });
  it('rejects negative by flooring to 0', () => {
    const a = new Date('2023-01-02T07:00:00Z').toISOString();
    const b = new Date('2023-01-01T23:00:00Z').toISOString();
    expect(calculateSleepDurationMin(a, b)).toBe(0);
  });
});

