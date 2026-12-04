// React
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

// React Navigation

export const useAuthNavigator = (screenname) => {
  const navigation = useNavigation();

  const navigate = (screenname) => navigation.navigate(screenname);
  const reset = ()=>navigation.reset({
      index: 0,
      routes: [{ name: "Home" }],
    });
  const goBack = (screenname) => navigation.goBack(screenname);
  return {navigate,reset,goBack}
};
