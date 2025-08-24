import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { Text } from "react-native";
import { useEffect } from "react";
import { SafeAreaView } from 'react-native-safe-area-context';
import "./global.css";
import * as Sentry from '@sentry/react-native';
import useAuthStore from "../store/auth.store";

Sentry.init({
  dsn: 'https://01b5fc16362d709c8b808825a44c5e0b@o4509890845409280.ingest.us.sentry.io/4509890853470208',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});
//app/_layout.tsx is the tab bar
export default Sentry.wrap(function App() {
  const {isLoading, fetchAuthenticatedUser} = useAuthStore()
  const [fontsLoaded, error] = useFonts({
    "Quicksand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
    "Quicksand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
    "Quicksand-SemiBold": require("../assets/fonts/Quicksand-SemiBold.ttf"),
    "Quicksand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
  });

  // if (!fontsLoaded) {
  //   return <SplashScreen />;
  // }

  useEffect(() => {
    if (error) {
      console.warn("Error loading fonts:", error);
    }
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, error]);

  useEffect(() =>{
    fetchAuthenticatedUser();
  }, [])
  if (!fontsLoaded || isLoading){
    return null
  }

  
  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
});