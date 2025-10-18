import * as Sentry from "@sentry/react-native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import LoadingScreen from "@/components/loading-screen";
import SplashScreen, { SplashContext } from "@/components/splashScreen";
import { AuthContext, AuthProvider } from "@/utils/authContext";

import "./global.css";
import "./i18n/config";

// ✅ Initialize Sentry first thing
Sentry.init({
  dsn: "https://fe52138df89df3453ba1d2b9b3b48c04@o4510179153936384.ingest.us.sentry.io/4510179163308032",
  tracesSampleRate: 1.0,
  enableNative: true,
  debug: true, // Optional: show Sentry logs in console for testing
});

export default Sentry.wrap(function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    "BebasNeue-Regular": require("../assets/fonts/BebasNeue-Regular.otf"),
    "Oswald-Regular": require("../assets/fonts/Oswald-Regular.ttf"),
  });

  const { t } = useTranslation();

  useEffect(() => {
    if (fontError) throw fontError; // Sentry automatically captures thrown errors
  }, [fontError]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AuthProvider>
      <RootLayoutInner />
    </AuthProvider>
  );
});

function RootLayoutInner() {
  const { isReady, isLoggedIn } = useContext(AuthContext);
  const [hasSeenSplash, setHasSeenSplash] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleLoadComplete = useCallback(() => setIsLoading(false), []);
  const completeSplash = useCallback(() => setHasSeenSplash(true), []);

  if (isLoading) return <LoadingScreen onLoadComplete={handleLoadComplete} />;

  if (!isReady) {
    return (
      <SplashContext.Provider value={{ completeSplash }}>
        <SplashScreen />
      </SplashContext.Provider>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#0A1931' : '#EAFDE7' }}>
      <StatusBar />

      {/* ✅ Sentry Test Button */}
      {/* <View style={{ padding: 20 }}>
        <Button
          title="Send Test Error to Sentry"
          onPress={() => {
            Sentry.captureException(new Error("🔥 Test error from Lob Tennis"));
            console.log("Sentry test error sent!");
          }}
          color="#FF3301"
        />
      </View> */}

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(protected)" />
        <Stack.Screen name="login" options={{ animation: "none" }} />
        <Stack.Screen name="signup" options={{ animation: "none" }} />
      </Stack>
    </View>
  );
}
