import React from 'react';
import { Text } from 'react-native-paper';

export default function ErrorView({ message }: { message?: string }) {
  if (!message) return null;
  return <Text style={{ color: 'red', padding: 8 }}>{message}</Text>;
}

