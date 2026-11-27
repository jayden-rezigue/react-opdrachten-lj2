import "./App.css";
import BookList from "./components/BookList";
import Header from "./components/Header";
import Layout from "./components/layout";

function App() {

  return (
    <>
    
      <Layout>
        <Header />
        <h1>Amazon Best Sellers</h1>
        <BookList />
      </Layout>
    </>
  );
}

export default App;
