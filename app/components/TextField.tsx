import React from 'react';
import { Controller, Control } from 'react-hook-form';
import { TextInput } from 'react-native-paper';

export default function TextField<T>({ control, name, label, secureTextEntry }: { control: Control<T>; name: any; label: string; secureTextEntry?: boolean }) {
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
          secureTextEntry={secureTextEntry}
          style={{ marginVertical: 8 }}
        />
      )}
    />
  );
}

