import { httpsCallable } from 'firebase/functions';
import { functions } from './firebase';

export type CoachInput = {
  uid: string;
  recentWorkouts: any[];
  recentMeals: any[];
  recentSleep: any[];
  goal: 'fat_loss' | 'strength' | 'endurance';
};

export type CoachOutput = {
  text: string;
  keywords: string[];
};

export async function getCoachAdvice(input: CoachInput): Promise<CoachOutput> {
  try {
    const call = httpsCallable(functions, 'postCoachAdvice');
    const res = await call(input);
    const data = (res?.data || {}) as CoachOutput;
    if (!data?.text) throw new Error('Invalid coach response');
    return data;
  } catch (e) {
    // Dev mock fallback
    return {
      text: '- Prioritize protein in your first meal\n- Add a brisk 20-minute walk\n- Sleep 7–8 hours tonight',
      keywords: ['protein', 'steps', 'sleep', 'hydration']
    };
  }
}

