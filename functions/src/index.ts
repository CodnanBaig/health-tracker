import * as functions from 'firebase-functions';
import { postCoachAdviceImpl } from './coach';

export const postCoachAdvice = functions.https.onCall(async (data, context) => {
  if (!context.auth?.uid) {
    throw new functions.https.HttpsError('unauthenticated', 'Authentication required');
  }
  const { uid, recentWorkouts, recentMeals, recentSleep, goal } = data || {};
  if (!uid || typeof uid !== 'string') {
    throw new functions.https.HttpsError('invalid-argument', 'uid is required');
  }
  try {
    const res = await postCoachAdviceImpl({ uid, recentWorkouts, recentMeals, recentSleep, goal });
    return res;
  } catch (e: any) {
    throw new functions.https.HttpsError('internal', e?.message ?? 'Failed to generate advice');
  }
});

