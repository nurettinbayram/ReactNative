import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useCallback, useState } from "react";
import { useRoute, useNavigation } from "@react-navigation/native";
import { COLORS } from "../../constants/color";
import ImagePicker from "./ImagePicker";
import LocationPicker from "./LocationPicker";
import CostumButton from "../UI/CostumButton";

export default function PlaceForm({ address }) {
  const [enteredTitle, setEnteredTitle] = useState("");
  const [enteredImage, setEnteredImage] = useState("");
  const [enteredLocation, setEnteredLocation] = useState("");

  const navigation = useNavigation();

  function changeTitleHandler(text) {
    setEnteredTitle(text);
  }
  const takeLocationHandler = useCallback((text) => {
    setEnteredLocation(text);
  });
  function takeImageHandler(text) {
    setEnteredImage(text);
  }

  function savePlaceHandler() {
    navigation.navigate("AllPlaces", {
      enteredTitle,
      enteredImage,
      enteredLocation,
      address,
    });
  }
  return (
    <ScrollView style={styles.form}>
      <View>
        <Text style={styles.label}>Title:</Text>
        <TextInput
          style={styles.input}
          onChangeText={changeTitleHandler}
          value={enteredTitle}
        />
      </View>
      <ImagePicker onTakeImage={takeImageHandler} />
      <LocationPicker onTakeLocation={takeLocationHandler} />
      <CostumButton onPress={savePlaceHandler}>Add Place</CostumButton>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  form: {
    padding: 24,
    // flex: 1, //=>cost a problem
  },
  label: {
    marginBottom: 4,
    fontWeight: "bold",
    color: COLORS.primary500,
  },
  input: {
    paddingVertical: 8,
    marginVertical: 8,
    paddingHorizontal: 4,
    fontSize: 16,
    borderBottomColor: COLORS.primary700,
    borderBottomWidth: 2,
    backgroundColor: COLORS.primary100,
  },
});
