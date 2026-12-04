// React
import { useState } from "react";
// React Native
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

// Icons
import { ArrowRight } from "src/icons/ArrowRight";

// Constants
import { colors } from "src/constants/colors";
export const ProfileRow = ({ icon, text,header,isBorder=true}) => {
  const [state,setState]=useState()
  return (
    <>
      <View><Text>{header}</Text></View>
      <View style={[styles.container,isBorder? styles.existBorder:null]}>
        <View>{icon}</View>
         <View><Text>{text}</Text></View>
         <TouchableOpacity><ArrowRight/></TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal:16,
    paddingVertical:24,
    display: "flex",
    flexDirection: "row",
    justifyContent:"space-between",
    alignItems:"center",
    borderColor:colors.borderColor                               
  },
  existBorder:{
    borderWidth:1,
    borderRadius:12,
  }
});
