import { Text, Pressable, StyleSheet,TouchableOpacity} from "react-native";
import { colors } from "../../constants/colors";
import { fonts } from "../../constants/fonts";



export const CustomButton = ({ text, style,callback}) => {
  return (
    <>
      <TouchableOpacity style={styles.button} onPress={callback}> 
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            fontWeight: 600,
            fontSize: 20,
          }}
        >
          {text}
        </Text>
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    width: "100%",
    backgroundColor: colors.primaryColor,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 8,
  },
});
