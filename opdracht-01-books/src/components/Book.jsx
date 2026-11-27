import { useState } from "react";

const Book = ({ title, author, image }) => {
  const [timesRead, setTimesRead] = useState(0);

  const incrementReadCount = () =>{
    setTimesRead(timesRead + 1)
  }

  return (
    <section>
      <img src={image} alt="loading" />
      <h1>{title}</h1>
      <h2>{author}</h2>
      <button onClick={incrementReadCount}>keer gelezen:{timesRead}</button>
    </section>
  );
};

export default Book;

// - Maak een state `timesRead` met setter `setTimesRead` en beginwaarde `0`
