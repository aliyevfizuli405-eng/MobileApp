// React Native
import { Text, Image, View, StyleSheet } from "react-native";

// Custom Componenets
import { CustomScreen } from "@components/CustomScreen/CustomScreen";
import { ForyouFeed } from "./ForyouFeed/ForyouFeed";

export const HomeScreen = () => {
  return (
    <>
      <CustomScreen pad={false}>
        <ForyouFeed/>
      </CustomScreen>
      ;
    </>
  );
};

const styles = StyleSheet.create({
  
});
