import axios from "axios";
const DATABASE_URL = "https://bookshelf-a3fb4-default-rtdb.firebaseio.com";

export async function sendData(book) {
  const response = await axios.post(DATABASE_URL + "/bookShelf.json", book);
  return await response.data.name;
}

export async function fetchData() {
  const response = await axios.get(DATABASE_URL + "/bookShelf.json");

  const dataList = [];

  for (const key in response.data) {
    const obj = {
      id: key,
      author: response.data[key].author,
      title: response.data[key].title,
      description: response.data[key].description,
      image: response.data[key].image,
      category: response.data[key].category,
    };
    dataList.push(obj);
  }
  return dataList;
}
