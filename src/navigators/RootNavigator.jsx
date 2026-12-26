import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import {RegisterScreen} from "./../screens/auth/Register/RegisterScreen"
import {SignUpScreen} from "./../screens/auth/SignUp/SignUpScreen"
import {OtpScreen} from "./../screens/auth/OTP/OtpScreen"
import {LoginScreen} from "./../screens/auth/Login/LoginScreen"
import { OnboardingScreen } from "../screens/auth/Onboarding/OnboardingScreen";
import { HomeScreen } from "src/screens/Main/HomeScreen";
import { ProfileScreen } from "src/screens/Profile/Profile";

export const RootNavigator = () => {
    const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
       <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen}/>
      <Stack.Screen name="Home" component={HomeScreen}/>
      <Stack.Screen name="Onboard" component={OnboardingScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="OtpScreen" component={OtpScreen} />
    </Stack.Navigator>
  );
};
