// React Native
import { View, Text, StyleSheet } from "react-native";

// Constants
import { colors } from "src/constants/colors";
// Custom Components
import { ProfileRow } from "@components/ProfileRow/ProfileRow";
export const ProfileRows = ({ rows, header }) => {
  return(
  <>
    <Text>{header}</Text>
    <View style={styles.container}>
      {rows.map((_, i) => (
        <ProfileRow key={i} icon={rows[i].icon} text={rows[i].yazi} isBorder={false} />
      ))}
    </View>
  </>);
};

const styles = StyleSheet.create({
  container: {
    width:"100%",
    backgroundColor: "#fff",
    borderWidth:1,
    borderRadius:12,
    borderColor:colors.borderColor
  },
});
