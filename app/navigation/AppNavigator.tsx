import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import WorkoutListScreen from '../screens/Workouts/WorkoutListScreen';
import WorkoutEditorScreen from '../screens/Workouts/WorkoutEditorScreen';
import MealListScreen from '../screens/Meals/MealListScreen';
import MealEditorScreen from '../screens/Meals/MealEditorScreen';
import SleepListScreen from '../screens/Sleep/SleepListScreen';
import SleepEditorScreen from '../screens/Sleep/SleepEditorScreen';
import CoachScreen from '../screens/Coach/CoachScreen';
import SettingsScreen from '../screens/Settings/SettingsScreen';

export type AppStackParamList = {
  Onboarding: undefined;
  Dashboard: undefined;
  WorkoutList: undefined;
  WorkoutEditor: { sessionId?: string } | undefined;
  MealList: undefined;
  MealEditor: { entryId?: string } | undefined;
  SleepList: undefined;
  SleepEditor: { entryId?: string } | undefined;
  Coach: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Dashboard' }} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ title: 'Onboarding' }} />
      <Stack.Screen name="WorkoutList" component={WorkoutListScreen} options={{ title: 'Workouts' }} />
      <Stack.Screen name="WorkoutEditor" component={WorkoutEditorScreen} options={{ title: 'Workout' }} />
      <Stack.Screen name="MealList" component={MealListScreen} options={{ title: 'Meals' }} />
      <Stack.Screen name="MealEditor" component={MealEditorScreen} options={{ title: 'Meal' }} />
      <Stack.Screen name="SleepList" component={SleepListScreen} options={{ title: 'Sleep' }} />
      <Stack.Screen name="SleepEditor" component={SleepEditorScreen} options={{ title: 'Sleep Entry' }} />
      <Stack.Screen name="Coach" component={CoachScreen} options={{ title: 'AI Coach' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
    </Stack.Navigator>
  );
}

