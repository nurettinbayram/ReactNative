import { View, Text, Button, StyleSheet } from "react-native";

import COLORS from "../../constants/COLORS";
import SPACING from "../../constants/SPACING";

function HomeScreen({ navigation }) {
  function showDetails() {
    navigation.navigate("Details", {
      title: "Home Details",
      message: "Welcome to Home Screen!",
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>

      <Button title="Go to Details" onPress={showDetails} />
    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background.secondary,
    padding: SPACING.lg,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary.main,
    marginBottom: SPACING.xl,
  },
});
