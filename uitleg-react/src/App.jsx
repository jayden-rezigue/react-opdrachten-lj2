import { useState } from 'react';
import './App.css'
import MovieList from './components/movieList'
import Navbar from './components/Navbar'

function App() {

  const [number, setNumber] = useState(10)
  const [book, setBook] = useState([
    {title: 'book0', author: 'book0'},
    {title: 'book1', author: 'book1'},
    {title: 'book2', author: 'book2'},
    {title: 'book3', author: 'book3'},
    {title: 'book4', author: 'book4'},
  ]);

  // let number = 10;

  function changeNumber(){
    setNumber(number + 1)
  }


  return (
    <>

    {book.map(b => (
      <Movie title={b.title} author={b.author}/>
    ))}
      {/* <Navbar/>
      <h1>het getal is :{number}</h1>
      <button onClick={changeNumber}>Click</button>
      <MovieList/> */}
    </>
  )
}

export default App
