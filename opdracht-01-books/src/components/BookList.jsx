import Book from "./Book";
import { useState } from "react";
import BookCounter from "./BookCounter";
import data from "../data";

const BookList = () => {
  const [books, setBooks] = useState(data);
  return (
    <section className="bookList">
      <BookCounter count={books.length} />
      {books.map((book) => (
        <Book title={book.title} author={book.author} image={book.image} />
      ))}



    </section>
  );
};

export default BookList;
