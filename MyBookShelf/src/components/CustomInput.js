import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React from "react";

export default function CustomInput({
  title,
  customStyle,
  aeraText,
  inputPops,
  onChangehandler,
}) {
  const inputStyle = [styles.input, customStyle];
  if (aeraText) {
    inputStyle.push(styles.aeraTextStyle);
  }

  return (
    <View>
      <View style={styles.container}>
        <Text style={styles.text}>{title}</Text>
        <TextInput
          style={inputStyle}
          {...inputPops}
          onChangeText={onChangehandler}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 5,
    marginTop: 10,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 2,
    fontSize: 18,
  },
  text: {
    marginBottom: 2,
    fontSize: 15,
    fontWeight: "600",
  },
  aeraTextStyle: {
    minHeight: 100,
    textAlignVertical: "top", //? Take care of it
  },
});
