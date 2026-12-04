// Import Reacts
import { useState } from "react";

// React Native 
import { View, Text, Image, StyleSheet } from "react-native";

// Constants
import { colors } from "../../../constants/colors";

// Components
import { CustomButton } from "@components/CustomButton/CustomButton";

// Custom Hooks
import { useAuthNavigator } from "../../../hooks/useAuthNavigator";


export const OnboardingScreen = () => {
  const {navigate}=useAuthNavigator()
  const screens = [
   {
    header:"Discover your next favourite restaurant",
    desc:"Find the best spots around you — from hidden gems to crowd favourites, all in one place.",
    imageUrl:require("@assets/images/onboard1.png")
   },
   {
    header:"Save the places you love",
    desc:"Create your own lists, organise favourites and revisit your best dining experiences anytime.",
    imageUrl:require("@assets/images/onboard2.png")
   },
   {
    header:"Share lists with friends & family",
    desc:"Plan meals together, share your favourite spots and discover what the people you trust recommend.",
    imageUrl:require("@assets/images/onboard3.png")
   }
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);

const currentScreen = screens[currentIndex];
const isLastScreen = currentIndex === screens.length - 1;

const handleContinue = () => {
  setCurrentIndex((index) => Math.min(index + 1, screens.length - 1));
};
  return (
    <>
      <View style={styles.container}>
        <View style={styles.skipContainer}>
          <Text style={styles.skip}>skip</Text>
        </View>
        <View style={{ display: "flex", alignItems: "center", marginTop: 50 }}>
          <Image source={currentScreen.imageUrl} style={{width:270,height:270,objectFit:"contain"}} />
        </View>
        <View style={styles.texts}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: 600,
              textAlign: "center",
              color: colors.primaryText,
              marginTop: 48,
              marginBottom: 10,
              paddingHorizontal: 40,
            }}
          >
            {currentScreen.header}
          </Text>
          <Text
            style={{
              color: colors.secondaryText,
              textAlign: "center",
              fontSize: 16,
              paddingHorizontal: 40,
            }}
          >
            {currentScreen.desc}
          </Text>
        </View>
        <View style={{ paddingHorizontal: 16, marginTop: 100 }}>
          <CustomButton text="Continue" callback={currentIndex==screens.length-1? ()=>navigate("Register") : ()=>handleContinue()} />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  skip: {
    color: colors.secondaryColor,
    fontSize: 18,
    fontWeight: 500,
  },
  skipContainer: {
    display: "flex",
    alignItems: "flex-end",
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  texts: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  current:{
    width:30,
    height:30,
    backgroundColor:"#22C55E"
  },
  noncurrent:{
    width:20,
    height:20,
    backgroundColor:"#22C55E29"
  }
});
