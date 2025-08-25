import React from 'react';
import { Card, Text } from 'react-native-paper';
import { VictoryArea, VictoryChart, VictoryTheme } from 'victory-native';

type Props = {
  title: string;
  data: { x: string | number; y: number }[];
  height?: number;
};

export default function ChartCard({ title, data, height = 180 }: Props) {
  return (
    <Card style={{ marginVertical: 8 }}>
      <Card.Title title={title} />
      <Card.Content>
        <VictoryChart theme={VictoryTheme.material} height={height}>
          <VictoryArea data={data} interpolation="monotoneX" style={{ data: { fill: '#7C7F87' } }} />
        </VictoryChart>
        {data.length === 0 && <Text>Nothing to show</Text>}
      </Card.Content>
    </Card>
  );
}

