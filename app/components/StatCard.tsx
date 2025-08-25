import React from 'react';
import { Card, Text } from 'react-native-paper';

type Props = { label: string; value: string | number; };

export default function StatCard({ label, value }: Props) {
  return (
    <Card style={{ marginVertical: 8 }}>
      <Card.Content>
        <Text variant="bodySmall" style={{ color: '#7C7F87' }}>{label}</Text>
        <Text variant="headlineMedium">{String(value)}</Text>
      </Card.Content>
    </Card>
  );
}

