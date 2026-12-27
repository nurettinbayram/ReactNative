import { View, Text, StyleSheet } from "react-native";

import COLORS from "../../constants/COLORS";

function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings Screen</Text>
    </View>
  );
}

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background.secondary,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary.main,
  },
});
