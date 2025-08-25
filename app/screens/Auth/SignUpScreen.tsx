import React from 'react';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import TextField from '../../components/TextField';
import ErrorView from '../../components/ErrorView';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigation } from '@react-navigation/native';

type FormValues = { email: string; password: string };

export default function SignUpScreen() {
  const { control, handleSubmit } = useForm<FormValues>({ defaultValues: { email: '', password: '' } });
  const setUser = useAuthStore((s) => s.setUser);
  const [error, setError] = React.useState<string | undefined>();
  const navigation = useNavigation<any>();

  const onSubmit = async (values: FormValues) => {
    setError(undefined);
    try {
      const res = await createUserWithEmailAndPassword(auth, values.email, values.password);
      setUser(res.user);
      navigation.navigate('Onboarding');
    } catch (e: any) {
      setError(e?.message ?? 'Failed to sign up');
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <Text variant="headlineSmall" style={{ marginBottom: 8 }}>Create account</Text>
      <ErrorView message={error} />
      <TextField<FormValues> control={control} name="email" label="Email" />
      <TextField<FormValues> control={control} name="password" label="Password" secureTextEntry />
      <Button mode="contained" onPress={handleSubmit(onSubmit)} style={{ marginTop: 8 }}>Sign Up</Button>
    </View>
  );
}

