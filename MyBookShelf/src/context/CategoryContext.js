import { createContext, useState, useEffect } from "react";
import { fetchData } from "../database/http";
// import { BOOKS } from "../constants/data";

export const CategoryContext = createContext();

export default function CategoryContextProvider({ children }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    async function getData() {
      const data = await fetchData();
      setBooks(data);
    }
    getData();
  }, []);

  async function categoryHandler(text) {
    const data = await fetchData();
    if (text === "All") {
      setBooks(data);
    } else {
      setBooks(
        data.filter(
          (book) =>
            book.category?.toLowerCase().trim() === text?.toLowerCase().trim(),
        ),
      );
    }
    console.log(data);
  }

  const value = {
    books: books,
    setBooks: setBooks,
    categoryHandler: categoryHandler,
  };
  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
}
