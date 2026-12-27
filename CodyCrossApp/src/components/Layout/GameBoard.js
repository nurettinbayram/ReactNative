import { View, StyleSheet } from "react-native";
import { useReducer, useRef, useState, useEffect } from "react";
import WordRow from "./WordRow";

function createInitialState(group) {
  const answers = {};

  group.words.forEach((word) => {
    answers[word.id] = Array(group.letterCount).fill("");
  });

  return {
    answers,
    revealedLetters: {},
    solvedWords: [],
    focusRequest: null,
  };
}

function gameReducer(state, action) {
  const { group } = action;

  switch (action.type) {
    case "UPDATE_LETTERS":
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.wordId]: action.letters,
        },
      };

    case "COMPLETE_WORD": {
      const word = group.words.find((item) => item.id === action.wordId);
      if (!word) return state;

      const userAnswer = action.letters.join("");

      if (userAnswer !== word.answer) {
        const clearedLetters = action.letters.map((_, index) =>
          state.revealedLetters[word.id]?.includes(index)
            ? word.answer[index]
            : "",
        );

        return {
          ...state,
          answers: {
            ...state.answers,
            [word.id]: clearedLetters,
          },
          focusRequest: {
            wordId: word.id,
            token: Date.now(),
          },
        };
      }

      const answers = {
        ...state.answers,
        [word.id]: [...action.letters],
      };

      const revealedLetters = { ...state.revealedLetters };
      const solvedWords = new Set([...state.solvedWords, word.id]);

      group.words.forEach((otherWord) => {
        if (otherWord.id === word.id) return;

        const updatedLetters = [...answers[otherWord.id]];
        const indexes = [...(revealedLetters[otherWord.id] || [])];

        for (let i = 0; i < group.letterCount; i++) {
          if (otherWord.answer[i] === word.answer[i]) {
            updatedLetters[i] = otherWord.answer[i];
            if (!indexes.includes(i)) indexes.push(i);
          }
        }

        answers[otherWord.id] = updatedLetters;
        revealedLetters[otherWord.id] = indexes;
      });

      group.words.forEach((item) => {
        if (answers[item.id].join("") === item.answer) {
          solvedWords.add(item.id);
        }
      });

      const currentIndex = group.words.findIndex((item) => item.id === word.id);

      const orderedWords = [
        ...group.words.slice(currentIndex + 1),
        ...group.words.slice(0, currentIndex),
      ];

      const nextWord = orderedWords.find(
        (item) =>
          !solvedWords.has(item.id) &&
          answers[item.id].some(
            (_, index) => !(revealedLetters[item.id] || []).includes(index),
          ),
      );

      return {
        ...state,
        answers,
        revealedLetters,
        solvedWords: [...solvedWords],
        focusRequest: nextWord
          ? { wordId: nextWord.id, token: Date.now() }
          : null,
      };
    }

    default:
      return state;
  }
}

export default function GameBoard({
  group,
  onActiveWordChange,
  onGroupComplete,
}) {
  const [state, dispatch] = useReducer(gameReducer, group, createInitialState);

  const [activeWordId, setActiveWordId] = useState(null);
  const wordRefs = useRef({});
  const lastFocusToken = useRef(null);
  const completedRef = useRef(false);

  function focusWordHandler(wordId) {
    setActiveWordId(wordId);
    const word = group.words.find((item) => item.id === wordId);
    onActiveWordChange(word);
  }

  function changeLetterHandler(wordId, updatedLetters) {
    dispatch({
      type: "UPDATE_LETTERS",
      wordId,
      letters: updatedLetters,
    });
  }

  function completeWordHandler(wordId, updatedLetters) {
    dispatch({
      type: "COMPLETE_WORD",
      wordId,
      letters: updatedLetters,
      group,
    });
  }

  useEffect(() => {
    const request = state.focusRequest;
    if (!request || request.token === lastFocusToken.current) return;

    lastFocusToken.current = request.token;

    const frame = requestAnimationFrame(() => {
      wordRefs.current[request.wordId]?.focusFirstAvailable();
    });

    return () => cancelAnimationFrame(frame);
  }, [state.focusRequest]);

  useEffect(() => {
    if (
      !completedRef.current &&
      group.words.length > 0 &&
      state.solvedWords.length === group.words.length
    ) {
      completedRef.current = true;
      onGroupComplete();
    }
  }, [state.solvedWords, group, onGroupComplete]);

  return (
    <View style={styles.container}>
      {group.words.map((word) => (
        <WordRow
          key={word.id}
          ref={(ref) => {
            wordRefs.current[word.id] = ref;
          }}
          word={word}
          letters={state.answers[word.id]}
          revealedIndexes={state.revealedLetters[word.id] || []}
          onChangeLetter={changeLetterHandler}
          onComplete={completeWordHandler}
          onWordFocus={focusWordHandler}
          isActive={activeWordId === word.id}
          isSolved={state.solvedWords.includes(word.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 24,
  },
});
