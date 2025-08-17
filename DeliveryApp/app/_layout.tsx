import { Stack } from "expo-router";
import {useFonts} from "expo-font";
import { SplashScreen } from "expo-router";
import { Text, View } from "react-native";
import { useEffect } from "react";
import "./global.css";
export default function App() {
  const [fontsLoaded, error] = useFonts({
    "Inter-Regular": require("./assets/fonts/Inter-Regular.ttf"),
    "Inter-Medium": require("./assets/fonts/Inter-Medium.ttf"),
    "Inter-SemiBold": require("./assets/fonts/Inter-SemiBold.ttf"),
    "Inter-Bold": require("./assets/fonts/Inter-Bold.ttf"),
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
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>hiii</Text>
    </View>
  );
}