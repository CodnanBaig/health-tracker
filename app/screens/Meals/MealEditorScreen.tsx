import React from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MealEntry, MealEntrySchema } from '../../utils/schema';
import TextField from '../../components/TextField';
import NumberField from '../../components/NumberField';
import ErrorView from '../../components/ErrorView';

export default function MealEditorScreen() {
  const { control, handleSubmit } = useForm<MealEntry>({
    resolver: zodResolver(MealEntrySchema),
    defaultValues: { date: new Date().toISOString(), items: [], totals: { calories: 0, protein: 0, carbs: 0, fat: 0 } }
  });
  const { fields, append } = useFieldArray({ control, name: 'items' });
  const [error, setError] = React.useState<string | undefined>();

  const addFoodItem = () => {
    append({
      name: '',
      brand: '',
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      qty: 1
    } as any);
  };

  const onSubmit = async (values: MealEntry) => {
    setError(undefined);
    try {
      // TODO: persist to Firestore at meals/{uid}/entries/{entryId}
      console.log('Meal data:', values);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to save');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text variant="titleMedium">Meal</Text>
      <ErrorView message={error} />
      <TextField<MealEntry> control={control} name="date" label="Date ISO" />
      
      {fields.map((f, idx) => (
        <View key={f.id}>
          <TextField<MealEntry> control={control} name={`items.${idx}.name` as any} label="Food Name" />
          <TextField<MealEntry> control={control} name={`items.${idx}.brand` as any} label="Brand" />
          <NumberField<MealEntry> control={control} name={`items.${idx}.calories` as any} label="Calories" />
          <NumberField<MealEntry> control={control} name={`items.${idx}.protein` as any} label="Protein" />
          <NumberField<MealEntry> control={control} name={`items.${idx}.carbs` as any} label="Carbs" />
          <NumberField<MealEntry> control={control} name={`items.${idx}.fat` as any} label="Fat" />
          <NumberField<MealEntry> control={control} name={`items.${idx}.qty` as any} label="Qty" />
        </View>
      ))}
      
      <Button onPress={addFoodItem} style={{ marginVertical: 8 }}>Add Food Item</Button>
      <Button mode="contained" onPress={handleSubmit(onSubmit)}>Save Meal</Button>
    </ScrollView>
  );
}

