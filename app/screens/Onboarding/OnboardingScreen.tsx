import React from 'react';
import { View, ScrollView } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserProfile, UserProfileSchema, GoalEnum } from '../../utils/schema';
import TextField from '../../components/TextField';
import NumberField from '../../components/NumberField';
import ErrorView from '../../components/ErrorView';
import { useAuthStore } from '../../store/useAuthStore';
import { setWithPending } from '../../services/firestore';

export default function OnboardingScreen() {
  const user = useAuthStore((s) => s.user);
  const { control, handleSubmit } = useForm<UserProfile>({
    resolver: zodResolver(UserProfileSchema),
    defaultValues: { email: user?.email ?? '', displayName: '', heightCm: 170, weightKg: 70, age: 30, goal: 'strength' as any }
  });
  const [error, setError] = React.useState<string | undefined>();

  const onSubmit = async (values: UserProfile) => {
    if (!user?.uid) return;
    setError(undefined);
    try {
      await setWithPending(`users/${user.uid}`, values);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to save profile');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text variant="headlineSmall">Tell us about you</Text>
      <ErrorView message={error} />
      <TextField<UserProfile> control={control} name="displayName" label="Name" />
      <NumberField<UserProfile> control={control} name="heightCm" label="Height (cm)" />
      <NumberField<UserProfile> control={control} name="weightKg" label="Weight (kg)" />
      <NumberField<UserProfile> control={control} name="age" label="Age" />
      <TextField<UserProfile> control={control} name="goal" label="Goal (fat_loss|strength|endurance)" />
      <Button mode="contained" onPress={handleSubmit(onSubmit)} style={{ marginTop: 8 }}>Save</Button>
    </ScrollView>
  );
}

