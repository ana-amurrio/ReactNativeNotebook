import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { Text } from "react-native";
import { useEffect } from "react";
import { SafeAreaView } from 'react-native-safe-area-context';
import "./global.css";
//app/_layout.tsx is the tab bar
export default function App() {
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

  return (
    <Stack/>
  );
}