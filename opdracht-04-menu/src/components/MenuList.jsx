import menu from "../data.js";
import MenuItem from "./MenuItem";
import { useState } from "react";

const MenuList = () => {
  const [gerechten, setGerechten] = useState(menu);
  return (
    <section className="menu-container">
      {gerechten.map((gerechten) => (
        <MenuItem
          title={gerechten.title}
          price={gerechten.price}
          img={gerechten.img}
          desc={gerechten.desc}
          id={gerechten.id}
          category={gerechten.category}
        />
      ))}
    </section>
  );
};

export default MenuList;
