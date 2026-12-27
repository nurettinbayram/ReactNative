import { TextInput, StyleSheet } from "react-native";
import COLORS from "../../constants/COLORS";

export default function LetterBox({
  value,
  onChangeText,
  onKeyPress,
  onFocus,
  onBlur,
  inputRef,
  isFocused,
  isLocked = false,
}) {
  return (
    <TextInput
      ref={inputRef}
      value={value}
      editable={!isLocked}
      onChangeText={onChangeText}
      onKeyPress={onKeyPress}
      onFocus={onFocus}
      onBlur={onBlur}
      maxLength={1}
      selectTextOnFocus
      autoCapitalize="characters"
      autoCorrect={false}
      spellCheck={false}
      keyboardType="default"
      caretHidden
      style={[
        styles.input,
        isFocused && styles.focused,
        isLocked && styles.locked,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: 50,
    height: 55,
    borderWidth: 2,
    borderColor: "#999",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
  },
  focused: {
    backgroundColor: COLORS.primary.light,
  },
  locked: {
    backgroundColor: "#C8E6C9",
    borderColor: "#4CAF50",
  },
});
