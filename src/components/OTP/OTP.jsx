import { useState, useRef } from "react";

import { View, Text, TextInput, StyleSheet } from "react-native";

export const OTP = ({ count }) => {
  const refs = useRef([]);

  const [inputText, setInputText] = useState(
    Object.assign({}, [...new Array(count).fill("")]),
  );

  const handleText = (text, i) => {
    if (!["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(text)) {
      setInputText({ ...inputText, [i]: "" });
    } else {
      setInputText({ ...inputText, [i]: text });
      if (i < count - 1) {
        refs.current[i + 1].focus();
      } else {
        refs.current[i].blur();
      }
    }
  };
  const handleDelete = (key, i) => {
    if (key === "Backspace") {
      if (inputText[i] === "" && i > 0) {
        refs.current[i - 1].focus();
      }
    }
  };

  return (
    <View style={styles.container}>
      {[...new Array(count)].map((_, i) => (
        <View key={i}>
          <TextInput
            value={inputText[i] || ""}
            onKeyPress={(e) => {
              handleDelete(e.nativeEvent.key, i);
            }}
            onChangeText={(text) => handleText(text, i)}
            maxLength={1}
            ref={(element) => {
              refs.current[i] = element;
            }}
            keyboardType="number-pad"
            style={{
              width: 64,
              height: 64,
              backgroundColor: "#fff",
              borderWidth: 1,
              borderColor: "#e0e0e0",
              borderRadius: 8,
              textAlign: "center",
              fontSize: 30,
            }}
            placeholder="-"
          />
        </View>
      ))}
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
