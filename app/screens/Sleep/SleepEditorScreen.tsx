import React from 'react';
import { ScrollView } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SleepEntry, SleepEntrySchema } from '../../utils/schema';
import TextField from '../../components/TextField';
import NumberField from '../../components/NumberField';
import ErrorView from '../../components/ErrorView';

export default function SleepEditorScreen() {
  const { control, handleSubmit, setValue } = useForm<SleepEntry>({
    resolver: zodResolver(SleepEntrySchema),
    defaultValues: { date: new Date().toISOString(), asleepAt: new Date().toISOString(), awakeAt: new Date().toISOString(), durationMin: 480, quality: 3 }
  });
  const [error, setError] = React.useState<string | undefined>();

  const applyPreset = () => {
    const d = new Date();
    const asleep = new Date(d);
    asleep.setHours(23, 0, 0, 0);
    const awake = new Date(d);
    awake.setDate(d.getDate() + 1);
    awake.setHours(7, 0, 0, 0);
    setValue('asleepAt', asleep.toISOString());
    setValue('awakeAt', awake.toISOString());
  };

  const onSubmit = async (values: SleepEntry) => {
    setError(undefined);
    try {
      // TODO: persist to Firestore at sleep/{uid}/entries/{entryId}
    } catch (e: any) {
      setError(e?.message ?? 'Failed to save');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text variant="titleMedium">Sleep</Text>
      <ErrorView message={error} />
      <TextField<SleepEntry> control={control} name="date" label="Date ISO" />
      <TextField<SleepEntry> control={control} name="asleepAt" label="Asleep at (ISO)" />
      <TextField<SleepEntry> control={control} name="awakeAt" label="Awake at (ISO)" />
      <NumberField<SleepEntry> control={control} name="durationMin" label="Duration (min)" />
      <NumberField<SleepEntry> control={control} name="quality" label="Quality (1-5)" />
      <Button onPress={applyPreset} style={{ marginVertical: 8 }}>Preset 23:00–07:00</Button>
      <Button mode="contained" onPress={handleSubmit(onSubmit)}>Save Sleep</Button>
    </ScrollView>
  );
}

