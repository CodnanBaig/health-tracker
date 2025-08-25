import React from 'react';
import { Controller, Control } from 'react-hook-form';
import { TextInput } from 'react-native-paper';

export default function NumberField<T>({ control, name, label }: { control: Control<T>; name: any; label: string }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value } }) => (
        <TextInput
          label={label}
          value={value !== undefined && value !== null ? String(value) : ''}
          onBlur={onBlur}
          onChangeText={(t) => onChange(t ? Number(t) : undefined)}
          keyboardType="numeric"
          style={{ marginVertical: 8 }}
        />
      )}
    />
  );
}

