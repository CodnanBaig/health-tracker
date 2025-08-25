import { z } from 'zod';

export const GoalEnum = z.enum(['fat_loss', 'strength', 'endurance']);

export const UserProfileSchema = z.object({
  email: z.string().email(),
  displayName: z.string().min(1).max(80),
  heightCm: z.number().min(50).max(260),
  weightKg: z.number().min(20).max(500),
  age: z.number().min(10).max(120),
  goal: GoalEnum,
  createdAt: z.any().optional(),
  lastActiveAt: z.any().optional()
});
export type UserProfile = z.infer<typeof UserProfileSchema>;

export const WorkoutSetSchema = z.object({
  reps: z.number().min(0),
  weightKg: z.number().min(0).optional(),
  durationSec: z.number().min(0).optional()
});

export const WorkoutExerciseSchema = z.object({
  name: z.string().min(1).max(80),
  sets: z.array(WorkoutSetSchema),
  notes: z.string().max(500).optional()
});

export const WorkoutSessionSchema = z.object({
  date: z.string().min(1),
  exercises: z.array(WorkoutExerciseSchema),
  totalVolume: z.number().min(0),
  createdAt: z.any().optional(),
  pendingSync: z.boolean().optional()
});
export type WorkoutSession = z.infer<typeof WorkoutSessionSchema>;

export const MealItemSchema = z.object({
  name: z.string().min(1).max(120),
  calories: z.number().min(0),
  protein: z.number().min(0),
  carbs: z.number().min(0),
  fat: z.number().min(0),
  qty: z.number().min(0).default(1),
  brand: z.string().max(80).optional(),
  barcode: z.string().optional()
});

export const MealEntrySchema = z.object({
  date: z.string().min(1),
  items: z.array(MealItemSchema),
  totals: z.object({
    calories: z.number().min(0),
    protein: z.number().min(0),
    carbs: z.number().min(0),
    fat: z.number().min(0)
  }),
  createdAt: z.any().optional(),
  pendingSync: z.boolean().optional()
});
export type MealEntry = z.infer<typeof MealEntrySchema>;

export const SleepEntrySchema = z.object({
  date: z.string().min(1),
  asleepAt: z.string().min(1),
  awakeAt: z.string().min(1),
  durationMin: z.number().min(0),
  quality: z.number().min(1).max(5),
  notes: z.string().max(500).optional(),
  createdAt: z.any().optional(),
  pendingSync: z.boolean().optional()
});
export type SleepEntry = z.infer<typeof SleepEntrySchema>;

export const CoachRecommendationSchema = z.object({
  date: z.string().min(1),
  type: z.enum(['workout', 'nutrition', 'sleep']),
  text: z.string().min(1),
  inputs: z.any().optional(),
  createdAt: z.any().optional()
});
export type CoachRecommendation = z.infer<typeof CoachRecommendationSchema>;

