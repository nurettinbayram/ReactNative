import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import PlaceItem from "./PlaceItem";
import { COLORS } from "../../constants/color";

/**
 * @param {{places: Array}}
 * @returns
 */
const PlacesList = ({ places }) => {
  if (!places || places.length === 0) {
    return (
      <View style={styles.fallBackContainer}>
        <Text style={styles.fallBackText}>
          No place added yet - start adding some!
        </Text>
      </View>
    );
  }
  return (
    <View>
      <FlatList
        data={places}
        renderItem={({ item }) => <PlaceItem place={item} />}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

export default PlacesList;

const styles = StyleSheet.create({
  fallBackContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  fallBackText: {
    fontSize: 18,
    color: COLORS.primary100,
  },
});
