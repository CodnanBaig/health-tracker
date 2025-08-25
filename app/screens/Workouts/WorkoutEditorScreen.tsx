import React from 'react';
import { ScrollView } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useForm, useFieldArray } from 'react-hook-form';
import TextField from '../../components/TextField';
import NumberField from '../../components/NumberField';
import ErrorView from '../../components/ErrorView';
import { WorkoutSession, WorkoutSessionSchema } from '../../utils/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { calculateTotalVolume } from '../../utils/calc';

export default function WorkoutEditorScreen() {
  const { control, handleSubmit, watch } = useForm<WorkoutSession>({
    resolver: zodResolver(WorkoutSessionSchema),
    defaultValues: { date: new Date().toISOString(), exercises: [{ name: '', sets: [{ reps: 10, weightKg: 20 }] }], totalVolume: 0 }
  });
  const { fields: exFields } = useFieldArray({ control, name: 'exercises' });
  const ex = watch('exercises');
  const total = calculateTotalVolume({ exercises: ex });
  const [error, setError] = React.useState<string | undefined>();

  const onSubmit = async (values: WorkoutSession) => {
    setError(undefined);
    try {
      // TODO: persist to Firestore at workouts/{uid}/sessions/{sessionId}
    } catch (e: any) {
      setError(e?.message ?? 'Failed to save');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text variant="titleMedium">Session</Text>
      <ErrorView message={error} />
      <TextField<WorkoutSession> control={control} name="date" label="Date ISO" />
      {exFields.map((f, idx) => (
        <React.Fragment key={f.id}>
          <TextField<WorkoutSession> control={control} name={`exercises.${idx}.name` as any} label={`Exercise ${idx + 1}`} />
          <NumberField<WorkoutSession> control={control} name={`exercises.${idx}.sets.0.reps` as any} label="Reps" />
          <NumberField<WorkoutSession> control={control} name={`exercises.${idx}.sets.0.weightKg` as any} label="Weight (kg)" />
        </React.Fragment>
      ))}
      <Text variant="bodyLarge" style={{ marginVertical: 8 }}>Total volume: {total}</Text>
      <Button mode="contained" onPress={handleSubmit(onSubmit)}>Save Workout</Button>
    </ScrollView>
  );
}

