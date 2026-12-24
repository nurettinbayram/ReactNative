import {
  StyleSheet,
  Text,
  View,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useContext, useEffect, useState } from "react";
import CustomInput from "../components/CustomInput";
import { ThemeContext } from "../context/ThemeContext";
import CategoryButton from "../components/CategoryButton";
import { sendData } from "../database/http";
import { CategoryContext } from "../context/CategoryContext";

export default function AddBookScreen() {
  const { theme } = useContext(ThemeContext);
  const { setBooks, books } = useContext(CategoryContext);

  const [inputs, setInputs] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
  });

  const customStyle = {
    backgroundColor: theme.sec,
    borderColor: theme.bg,
  };

  function inputOnChangeHandler(type, value) {
    setInputs((currentValue) => {
      return { ...currentValue, [type]: value };
    });
  }

  async function addBookHandler() {
    const data = {
      title: inputs.title,
      author: inputs.author,
      category: inputs.category,
      description: inputs.description,
      image:
        "https://cdn.kobo.com/book-images/8d6b4e9c-135a-432d-95af-a0081c6051a9/353/569/90/False/savas-ve-bars-4.jpg",
    };
    const id = await sendData(data);
    const localData = { ...data, id: id };
    setBooks((currentValue) => [...currentValue, localData]);
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <CustomInput
          customStyle={customStyle}
          title="Title"
          inputPops={{ placeholder: "Enter book title", value: inputs.title }}
          onChangehandler={inputOnChangeHandler.bind(this, "title")}
        />
        <CustomInput
          customStyle={customStyle}
          title="Author"
          inputPops={{ placeholder: "Enter author", value: inputs.author }}
          onChangehandler={inputOnChangeHandler.bind(this, "author")}
        />
        <CustomInput
          customStyle={customStyle}
          title="Category"
          inputPops={{
            placeholder: "Enter book category",
            value: inputs.category,
          }}
          onChangehandler={inputOnChangeHandler.bind(this, "category")}
        />
        <CustomInput
          customStyle={customStyle}
          title="Discription"
          inputPops={{
            placeholder: "Enter description",
            value: inputs.description,
            multiline: "multiline",
          }}
          onChangehandler={inputOnChangeHandler.bind(this, "description")}
          aeraText={true}
        />
        <View style={styles.submitBtn}>
          <CategoryButton onCategory={addBookHandler} title="Submit" />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  submitBtn: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
});
