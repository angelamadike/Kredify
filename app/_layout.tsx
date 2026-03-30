import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack >
        <Stack.Screen name='index' options={{headerShown: false}} />
        <Stack.Screen name='splash1' options={{headerShown: false}} />
        <Stack.Screen name='splash2' options={{headerShown: false}} />
        <Stack.Screen name='splash3' options={{headerShown: false}} />
        <Stack.Screen name='Login' options={{headerShown: false}} />
        <Stack.Screen name='accountDetails' options={{headerShown: false}} />
        <Stack.Screen name='veifyPhoneNumber' options={{headerShown: false}} />
        <Stack.Screen name='idDocuments' options={{headerShown: false}} />
        <Stack.Screen name='proofOfAddress' options={{headerShown: false}} />
        <Stack.Screen name='success' options={{headerShown: false}} />
        <Stack.Screen name='createPassword' options={{headerShown: false}} />
        <Stack.Screen name='success2' options={{headerShown: false}} />
        <Stack.Screen name='dashboard' options={{headerShown: false}} />
        <Stack.Screen name='sideMenuBar' options={{headerShown: false}} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
