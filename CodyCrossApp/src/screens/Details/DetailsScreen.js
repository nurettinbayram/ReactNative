import { View, StyleSheet } from "react-native";
import COLORS from "../../constants/COLORS";
import SPACING from "../../constants/SPACING";
import Leters from "../../components/Layout/Leters";

export default function DetailsScreen() {
  return (
    <View style={styles.container}>
      <Leters />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: COLORS.background.secondary,
    padding: SPACING.lg,
  },
});
