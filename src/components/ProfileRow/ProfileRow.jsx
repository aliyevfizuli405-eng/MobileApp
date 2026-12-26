// React
import { useState } from "react";
// React Native
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

// Icons
import { ArrowRight } from "src/icons/ArrowRight";

// Constants
import { colors } from "src/constants/colors";
export const ProfileRow = ({ icon, text, header, isBorder = true,stil}) => {
  const [state, setState] = useState()
  return (
    <>
      <View>
        <Text style={{ marginBottom: 8, color: colors.secondaryText }}>{header}</Text>
        <View style={[styles.container, isBorder ? styles.existBorder : null]}>
          <View style={{display:"flex",flexDirection:"row",gap:8,alignItems:"center"}}>
            <View>{icon}</View>
            <View><Text style={[styles.rowText,stil]}>{text}</Text></View>
          </View>
          <TouchableOpacity><ArrowRight /></TouchableOpacity>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderColor: colors.borderColor
  },
  existBorder: {
    borderWidth: 1,
    borderRadius: 12,
  },
  rowText:{
    fontSize:14,
    color:colors.primaryText,
    fontWeight:500,
  }
});
