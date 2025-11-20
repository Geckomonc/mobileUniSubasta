import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import SafeScreen from "../components/SafeScreen";
import { useAuthStore } from "../store/authStore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { checkAuth, token, isCheckingAuth } = useAuthStore();
  const fontsLoaded = true;

  /* const [fontsLoaded] = useFonts({
    "JetBrainsMono-Medium": require("../assets/fonts/JetBrainsMono-Medium.ttf"),
  }); */

  // Oculta el splash cuando ya están listas las fuentes
  useEffect(() => {
    if (fontsLoaded && !isCheckingAuth) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, isCheckingAuth]);

  // Cargar auth desde AsyncStorage
  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (!fontsLoaded || isCheckingAuth) return;

    const inAuthGroup = segments[0] === "(auth)";
    const signedIn = !!token;

    if (!signedIn && !inAuthGroup) {
      router.replace("/(auth)");
    } else if (signedIn && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [token, segments, isCheckingAuth, fontsLoaded]);

  return (
    <SafeAreaProvider>
      <SafeScreen>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </SafeScreen>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}


