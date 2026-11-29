// React
import { useEffect, useState } from "react";

// Expo
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import * as ExpoSplashScreen from "expo-splash-screen";

// React Navigation
import { NavigationContainer } from "@react-navigation/native";
import { RootNavigator } from "./src/navigators/RootNavigator";


// React Native
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// Fonts
import { fontsToLoad } from "./src/constants/fonts";

// Screens
import { SplashScreen } from "./src/screens/auth/SplashScreen/SplashScreen";
// Prevent Expo native splash from hiding automatically
ExpoSplashScreen.preventAutoHideAsync().catch(() => {});





// Main App
export default function App() {
  const [fontsLoaded, fontError] = useFonts(fontsToLoad);

  const [isShowSplash, setIsShowSplash] = useState(true);

  // Hide native splash when fonts are ready
  useEffect(() => {
    if (fontsLoaded || fontError) {
      ExpoSplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  // Display custom splash for 3 seconds
  useEffect(() => {
    if (!fontsLoaded && !fontError) return;

    const timer = setTimeout(() => {
      setIsShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [fontsLoaded, fontError]);

  // Wait for fonts
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: "white",
        }}
        edges={["top", "left", "right"]}
      >
        <StatusBar style="dark" />

        {isShowSplash ? (
          <SplashScreen />
        ) : (
          <NavigationContainer>
            <RootNavigator/>
          </NavigationContainer>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
