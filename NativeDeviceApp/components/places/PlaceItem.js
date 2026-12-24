import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS } from "../../constants/color";

/**
 *
 * @param {{place: Place, onSelect:Function}} param0
 * @returns
 */
const PlaceItem = ({ place, onSelect }) => {
  return (
    <Pressable onPress={onSelect} style={styles.item}>
      <Image source={{ uri: place.imageUri }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{place.title}</Text>
        <Text style={styles.address}>{place.address}</Text>
      </View>
    </Pressable>
  );
};

export default PlaceItem;

const styles = StyleSheet.create({
  item: {
    elevation: 2,
    shadowColor: "black",
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.35,
    shadowRadius: 3,
    flexDirection: "row",
    alignItems: "flex-start",
    borderRadius: 6,
    marginVertical: 12,
    backgroundColor: COLORS.primary500,
  },
  pressed: {
    opacity: 0.8,
  },
  image: {
    flex: 1,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    height: 100,
  },
  info: {
    flex: 2,
    padding: 12,
  },
  title: {
    fontSize: 18,
    color: COLORS.primary700,
    fontWeight: "bold",
  },
  address: {
    fontSize: 12,
    color: COLORS.primary700,
  },
});
