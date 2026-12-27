import { View, StyleSheet } from "react-native";
import { forwardRef, useRef, useState, useImperativeHandle } from "react";
import LetterBox from "../UI/LetterBox";

const WordRow = forwardRef(function WordRow(
  {
    word,
    letters,
    revealedIndexes = [],
    onChangeLetter,
    onComplete,
    onWordFocus,
    isActive,
    isSolved = false,
  },
  ref,
) {
  const inputRefs = useRef([]);
  const [focusedIndex, setFocusedIndex] = useState(null);

  useImperativeHandle(ref, () => ({
    focusFirstAvailable() {
      if (isSolved) return false;

      const firstAvailableIndex = letters.findIndex(
        (_, index) => !revealedIndexes.includes(index),
      );

      if (firstAvailableIndex !== -1) {
        inputRefs.current[firstAvailableIndex]?.focus();
        return true;
      }

      return false;
    },
  }));

  function findNextAvailableIndex(currentIndex) {
    for (let i = currentIndex + 1; i < letters.length; i++) {
      if (!revealedIndexes.includes(i)) return i;
    }
    return -1;
  }

  function findPreviousAvailableIndex(currentIndex) {
    for (let i = currentIndex - 1; i >= 0; i--) {
      if (!revealedIndexes.includes(i)) return i;
    }
    return -1;
  }

  function backspaceHandler(event, index) {
    if (event.nativeEvent.key !== "Backspace" || isSolved) return;

    if (letters[index] === "") {
      const previousIndex = findPreviousAvailableIndex(index);
      if (previousIndex !== -1) {
        inputRefs.current[previousIndex]?.focus();
      }
    }
  }

  function changeLetterHandler(text, index) {
    if (revealedIndexes.includes(index) || isSolved) return;

    const updatedLetters = [...letters];
    updatedLetters[index] = text.slice(-1).toUpperCase();

    onChangeLetter(word.id, updatedLetters);

    if (text.length > 0) {
      const nextIndex = findNextAvailableIndex(index);
      if (nextIndex !== -1) {
        inputRefs.current[nextIndex]?.focus();
      }
    }

    if (updatedLetters.every((letter) => letter !== "")) {
      onComplete(word.id, updatedLetters);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {letters.map((letter, index) => (
          <LetterBox
            key={`${word.id}-${index}`}
            value={letter}
            inputRef={(ref) => {
              inputRefs.current[index] = ref;
            }}
            onChangeText={(text) => changeLetterHandler(text, index)}
            onKeyPress={(event) => backspaceHandler(event, index)}
            onFocus={() => {
              setFocusedIndex(index);
              onWordFocus(word.id);
            }}
            onBlur={() => {
              setFocusedIndex((current) =>
                current === index ? null : current,
              );
            }}
            isFocused={isActive && focusedIndex === index}
            isLocked={isSolved || revealedIndexes.includes(index)}
          />
        ))}
      </View>
    </View>
  );
});

export default WordRow;

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
});
