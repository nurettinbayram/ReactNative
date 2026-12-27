import { View, Text, StyleSheet } from "react-native";

import COLORS from "../../constants/COLORS";

function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen</Text>
    </View>
  );
}

export default ProfileScreen;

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
