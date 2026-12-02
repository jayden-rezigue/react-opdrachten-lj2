import { useEffect, useState } from "react";
import './App.css';
import MovieList from "./components/movieList";
import ProductList from "./components/ProductList";


function app() {
  const [count, SetCount] = useState(0)
  
  useEffect (() => {
  SetCount(count + 1)
  },[])

  return ( 
    <>
    <h1>films/</h1>

    <h2>{count}</h2>

    <MovieList/>
    <ProductList/>
    </>
   );
}
 
export default app;