import { Stack } from 'expo-router';
import '../../global.css';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {},
      }}
    >
      <Stack.Screen
        name='(protected)'
        options={{
          animation: 'none',
        }}
      />
      <Stack.Screen
        name='(auth)'
        options={{
          animation: 'none',
        }}
      />
    </Stack>
  );
}
