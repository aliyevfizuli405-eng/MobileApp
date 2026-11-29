import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import {RegisterScreen} from "./../screens/auth/Register/RegisterScreen"
import {SignUpScreen} from "./../screens/auth/SignUp/SignUpScreen"
import {OtpScreen} from "./../screens/auth/OTP/OtpScreen"
import {LoginScreen} from "./../screens/auth/Login/LoginScreen"
import { OnboardingScreen } from "../screens/auth/Onboarding/OnboardingScreen";


export const RootNavigator = () => {
    const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="OtpScreen" component={OtpScreen} />
      <Stack.Screen name="Onboard" component={OnboardingScreen} />
    </Stack.Navigator>
  );
};
