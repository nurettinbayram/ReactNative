import { Button, StyleSheet, Text, View, FlatList } from "react-native";
import { useContext } from "react";
import { ReadContext } from "../context/ReadContext";
import BookCard from "../components/BookCard";
import { CategoryContext } from "../context/CategoryContext";

//=>The perpuse of this page has been changing to Read screen.
export default function ReadScreen() {
  const { ids } = useContext(ReadContext);
  const { books } = useContext(CategoryContext);

  const readBooks = books.filter((book) => ids.includes(book.id));

  function readGridHandler(itemData) {
    return <BookCard itemData={itemData.item} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={readBooks}
        renderItem={readGridHandler}
        keyExtractor={(item) => item.id}
        numColumns={3} //->3'erli yap
        columnWrapperStyle={{
          justifyContent: "center",
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    // flexWrap: "wrap", //->Normal hizalamada sondaki sigmayinca asagiya gitmesini saglar
  },
});
