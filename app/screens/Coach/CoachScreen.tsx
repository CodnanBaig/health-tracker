import React from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Chip, Text } from 'react-native-paper';
import { getCoachAdvice } from '../../services/coach';

export default function CoachScreen() {
  const [loading, setLoading] = React.useState(false);
  const [text, setText] = React.useState<string>('');
  const [keywords, setKeywords] = React.useState<string[]>([]);

  const fetchAdvice = async () => {
    setLoading(true);
    try {
      const res = await getCoachAdvice({ uid: 'demo', recentWorkouts: [], recentMeals: [], recentSleep: [], goal: 'strength' });
      setText(res.text);
      setKeywords(res.keywords || []);
    } finally {
      setLoading(false);
    }
  };

  const applyTip = () => {
    // TODO: prefill tomorrow plan
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Button mode="contained" onPress={fetchAdvice} loading={loading} style={{ marginBottom: 8 }}>Get Advice</Button>
      {text ? (
        <View>
          {text.split('\n').map((line, idx) => (
            <Text key={idx} style={{ marginVertical: 4 }}>• {line}</Text>
          ))}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
            {keywords.map((k) => (
              <Chip key={k} style={{ margin: 4 }}>{k}</Chip>
            ))}
          </View>
          <Button onPress={applyTip}>Apply tip</Button>
        </View>
      ) : (
        <Text>Tap Get Advice to generate tips</Text>
      )}
    </ScrollView>
  );
}

