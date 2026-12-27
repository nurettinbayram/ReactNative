import {
  StyleSheet,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  View,
} from "react-native";
import { useState } from "react";
import { GAME_GROUPS } from "../../data/DATA";
import GameBoard from "./GameBoard";

export default function Leters() {
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0);
  const [activeWord, setActiveWord] = useState(null);

  const currentGroup = GAME_GROUPS[currentGroupIndex];

  function nextGroupHandler() {
    setActiveWord(null);

    setCurrentGroupIndex((currentIndex) => {
      if (currentIndex < GAME_GROUPS.length - 1) {
        return currentIndex + 1;
      }

      return currentIndex;
    });
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {activeWord && (
        <View style={styles.questionContainer}>
          <Text style={styles.questionLabel}>Translate into English</Text>
          <Text style={styles.question}>{activeWord.question}</Text>
        </View>
      )}
      <ScrollView
        style={styles.boardContainer}
        contentContainerStyle={styles.boardContent}
        keyboardShouldPersistTaps="always"
      >
        <GameBoard
          key={currentGroup.id}
          group={currentGroup}
          onActiveWordChange={setActiveWord}
          onGroupComplete={nextGroupHandler}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  boardContainer: {
    flex: 1,
  },
  boardContent: {
    flexGrow: 1,
    // justifyContent: "center",
  },
  questionContainer: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#DDDDDD",
    alignItems: "center",
  },
  questionLabel: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 6,
  },
  question: {
    fontSize: 24,
    fontWeight: "800",
    color: "#222222",
  },
});
