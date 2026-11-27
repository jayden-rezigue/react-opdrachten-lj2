import Book from "./Book";
import { useState } from "react";
import BookCounter from "./BookCounter";

const BookList = () => {
  const [books, setBooks] = useState([
    {
      title: "Harry Potter",
      author: "J.K. Rowling",
      image: "/images/book-1.png",
    },
    {
      title: "Fantasia VI",
      author: "Geronimo stilto",
      image: "/images/book-2.png",
    },
    {
      title: "The Hunger Games",
      author: "Suzzane Collins",
      image: "/images/book-3.png",
    },
    
  ]);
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
