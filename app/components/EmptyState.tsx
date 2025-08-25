import React from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-paper';

export default function EmptyState({ title = 'Nothing here yet', subtitle }: { title?: string; subtitle?: string }) {
  return (
    <View style={{ padding: 16, alignItems: 'center' }}>
      <Text variant="titleMedium" style={{ marginBottom: 4 }}>
        {title}
      </Text>
      {subtitle && (
        <Text variant="bodyMedium" style={{ color: '#7C7F87', textAlign: 'center' }}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

