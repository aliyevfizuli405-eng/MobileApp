// React Native
import { Text, View, StyleSheet, Settings, ScrollView } from "react-native";

// Custom Components
import { CustomButton } from "@components/CustomButton/CustomButton";

// Constants
import { colors } from "src/constants/colors";

// Icons
import { ReferFriend } from "src/icons/ReferFriend";
import { Star } from "src/icons/Star";

// Hooks
import { useAuthNavigator } from "src/hooks/useAuthNavigator";
import { ProfileRow } from "@components/ProfileRow/ProfileRow";
import { ProfileIcon } from "src/icons/ProfileIcon";
import { Followers } from "src/icons/Followers";
import { Settings as Fizuli } from "src/icons/Settings";
import { ProfileRows } from "@components/ProfileRows/ProfileRows";
import { Globus } from "src/icons/Globus";
import { Questions } from "src/icons/Questions";
import { Logout } from "src/icons/Logout";
import { BottomPanel } from "@components/BottomPanel/BottomPanel";

const smallItems=[
   {
    id: 1,
    icon: <Questions/>,
    yazi: "Get support",
  },
  {
    id: 2,
    icon: <Logout />,
    yazi: "Log out",
    style:{color:"#EC221F"}
  },

]
const aboutItems = [
  {
    id: 1,
    icon: <ProfileIcon />,
    yazi: "Personal details",
  },
  {
    id: 2,
    icon: <Followers />,
    yazi: "Manage followers",
  },
  {
    id: 3,
    icon: <Fizuli />,
    yazi: "Settings",
  },
  {
    id: 4,
    icon: <Globus />,
    yazi: "Language",
  },
];

export const ProfileScreen = () => {
  const { navigate } = useAuthNavigator();
  return (
    <>
    <ScrollView style={{position:"relative",backgroundColor:"#fff"}}>
      <View style={styles.container}>
        <View style={styles.profileContainer}>
          <Text style={styles.profileTitle}>Your Profile</Text>
          <Text style={styles.profileDesc}>
            Find your rewards and manage your account by logging in
            or signing up
          </Text>
        </View>
        <View>
          <CustomButton
            text="Log in or sign up"
            callback={() => navigate("Register")}
          />
        </View>
        <View style={{ marginTop: 24, display: "flex",gap:24}}>
          <ProfileRow
            text={"Refer a friend"}
            icon={<ReferFriend />}
            header={"Rewards"}
          />
          <ProfileRow
            text={"Review"}
            icon={<Star />}
            header={"Your Activity"}
          />
          <ScrollView>
            <ProfileRows rows={aboutItems} header={"About You"} />
          </ScrollView>
          <ProfileRows rows={smallItems} header={"Help Center"}/>
        </View>
      </View>
      </ScrollView>
      <BottomPanel/>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    position:"relative"
  },
  profileContainer: {
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  profileTitle: {
    textAlign: "center",
    fontSize: 24,
    color: colors.primaryText,
    fontWeight: 700,
    marginBottom: 8,
  },
  profileDesc: {
    textAlign: "center",
    color: colors.secondaryText,
    fontWeight: 400,
    fontSize: 14,
  },
});
