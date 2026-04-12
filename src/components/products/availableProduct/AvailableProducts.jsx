import SingleCard from "./../card/SingleCard";

const AvailableProducts = ({ products, selectedCard, setSelectedCard }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product, ind) => (
        <SingleCard
          key={ind}
          product={product}
          selectedCard={selectedCard}
          setSelectedCard={setSelectedCard}
        />
      ))}
    </div>
  );
};

export default AvailableProducts;
