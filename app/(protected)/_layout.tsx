// import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Redirect, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useContext } from 'react';
import { AuthContext } from '@/utils/authContext';

export const unstable_settings = {
  anchor: '(tabs)',
};


// const isLoggedIn = false

export default function ProtectedLayout() {
  const colorScheme = useColorScheme();
  const authState = useContext(AuthContext);

  if (!authState.isReady) {
    return null;
  }

  if (!authState.isLoggedIn) {
    return <Redirect href="/login" />
  }

  // if (!isLoggedIn) {
  //   return <Redirect href="/login" />
  // }

  return (
     <>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
    </>
  );
}
