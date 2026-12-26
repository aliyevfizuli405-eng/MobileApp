
import { View, StyleSheet,TouchableOpacity} from "react-native";

// Icons
import { HomeIcon } from "src/icons/HomeIcon";
import { Search } from "src/icons/Search";
import { HeartIcon } from "src/icons/Heart";
import { ProfileGreen } from "src/icons/ProfileGreen";
import { colors } from "src/constants/colors";

export const BottomPanel = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.item}>
          <HomeIcon />

        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Search />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <HeartIcon />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <ProfileGreen />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 50,
    backgroundColor: "#fffff00",
    zIndex: 10,
  },

  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#ffffff20",
    borderWidth: 1,
    borderColor: colors.borderColor,
    paddingVertical: 20,
    borderRadius: 12,
  },

  item: {
    alignItems: "center",
    justifyContent: "center",
  },
});
