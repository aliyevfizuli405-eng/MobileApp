// React
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

// React Navigation

export const useAuthNavigator = (screename) => {
  const navigation = useNavigation();

  const navigate = () => navigation.navigate(screename);
  const reset = ()=>navigation.reset({
      index: 0,
      routes: [{ name: "Home" }],
    });
  const goBack = () => navigation.goBack(screename);
  return {navigate,reset,goBack}
};
