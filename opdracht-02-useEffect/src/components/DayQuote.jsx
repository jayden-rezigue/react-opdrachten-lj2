import { useEffect, useState } from "react";

const DayQuote = () => {
  const [quote, setquote] = useState("");

  const quotes = [
    "Zondag: Rust is ook productiviteit.",
    "Maandag: Een nieuwe week, een nieuwe kans.",
    "Dinsdag: Kleine stappen leiden tot grote resultaten.",
    "Woensdag: Halverwege, blijf doorgaan!",
    "Donderdag: Je bent verder dan je denkt.",
    "Vrijdag: Het weekend is bijna in zicht!",
    "Zaterdag: Geniet van je vrije tijd.",
  ];

  useEffect(() => {
    let dayOfTheWeek = new Date().getDay();

    let bilalISEenEikel = quotes[dayOfTheWeek];

    setquote(bilalISEenEikel);
  });

  return (
    <>
      <h2>{quote}</h2>
    </>
  );
};

export default DayQuote;
