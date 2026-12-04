// Reacts
import { useState } from "react";

// React Natives
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

// Constants
import { colors } from "src/constants/colors";

export const ForyouFeed = () => {
  const { activeTab, setActiveTab } = useState("For you"); //feed
  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => setActiveTab("For you")}>
          <Text style={styles.headerText}>For you</Text>
          {activeTab == "For you" && <View style={styles.active} />}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("Feed")}>
          <Text style={styles.headerText}>Feed</Text>
           {activeTab == "Feed" && <View style={styles.active} />}
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    gap: 32,
    borderBottomWidth: 1,
    borderColor: colors.borderColor,
    paddingLeft: 16,
  },
  active: {
    width: "100%",
    height: 1,
    borderBottomWidth: 1,
    paddingBottom: 13,
    borderRadius: 1,
  },
  headerText: {
    fontSize: 16,
    color: colors.primaryText,
  },
});
