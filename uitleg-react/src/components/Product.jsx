const Product = ({productnaam, beschrijving, prijs}) => {
  return (
    <>
      <h1>{productnaam}</h1>
      <h3>{prijs}</h3>
      <p>{beschrijving}</p>
      <button>Product toevoegen</button>
    </>
  );
};

export default Product;
