import '../global.css';

import { queryClient } from '@/lib/queryClient';
import * as sentry from '@/lib/sentry';
import { useAuth } from '@/stores/auth';
import {
  Fraunces_500Medium,
  Fraunces_600SemiBold,
  Fraunces_700Bold,
  useFonts,
} from '@expo-google-fonts/fraunces';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

sentry.init();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Fraunces_500Medium,
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const hydrate = useAuth((s) => s.hydrate);
  const isReady = useAuth((s) => s.isReady);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (fontsLoaded && isReady) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [fontsLoaded, isReady]);

  if (!fontsLoaded || !isReady) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
        <SafeAreaProvider>
          <AuthGate />
          <StatusBar style="light" />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}

function AuthGate() {
  const session = useAuth((s) => s.session);
  const profile = useAuth((s) => s.profile);
  const segments = useSegments();
  const router = useRouter();
  const [navReady, setNavReady] = useState(false);

  useEffect(() => {
    setNavReady(true);
  }, []);

  useEffect(() => {
    if (!navReady) return;
    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = inAuthGroup && (segments[1] as string) === 'onboarding';
    const needsOnboarding =
      session != null && (!profile?.interests || profile.interests.length === 0);

    if (!session && !inAuthGroup) {
      router.replace('/(auth)/welcome');
      return;
    }
    if (session && needsOnboarding && !inOnboarding) {
      router.replace('/(auth)/onboarding/interests');
      return;
    }
    // Mid-onboarding users stay put even if interests just got persisted.
    if (session && !needsOnboarding && inAuthGroup && !inOnboarding) {
      router.replace('/(tabs)');
    }
  }, [session, profile, segments, navReady, router]);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0D0D0D' } }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
