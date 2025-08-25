import React from 'react';
import { Controller, Control } from 'react-hook-form';
import { TextInput } from 'react-native-paper';

export default function DateTimeField<T>({ control, name, label, placeholder }: { control: Control<T>; name: any; label: string; placeholder?: string }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value } }) => (
        <TextInput
          label={label}
          value={(value as any) ?? ''}
          onBlur={onBlur}
          onChangeText={onChange}
          placeholder={placeholder}
          style={{ marginVertical: 8 }}
        />
      )}
    />
  );
}

