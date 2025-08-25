import { WorkoutSessionSchema, MealEntrySchema, SleepEntrySchema, UserProfileSchema } from '../../app/utils/schema';

describe('UserProfileSchema', () => {
  it('passes valid profile', () => {
    const data = UserProfileSchema.parse({
      email: 'a@b.com', displayName: 'A', heightCm: 170, weightKg: 70, age: 30, goal: 'strength'
    });
    expect(data.displayName).toBe('A');
  });
});

describe('WorkoutSessionSchema', () => {
  it('fails missing date', () => {
    expect(() => WorkoutSessionSchema.parse({ exercises: [], totalVolume: 0 } as any)).toThrow();
  });
});

describe('MealEntrySchema', () => {
  it('valid with items', () => {
    const data = MealEntrySchema.parse({
      date: '2023-01-01',
      items: [
        { name: 'Eggs', calories: 100, protein: 10, carbs: 0, fat: 5, qty: 2 }
      ],
      totals: { calories: 200, protein: 20, carbs: 0, fat: 10 }
    });
    expect(data.items.length).toBe(1);
  });
});

describe('SleepEntrySchema', () => {
  it('invalid quality > 5', () => {
    expect(() => SleepEntrySchema.parse({ date: 'x', asleepAt: 'a', awakeAt: 'b', durationMin: 60, quality: 6 })).toThrow();
  });
});

