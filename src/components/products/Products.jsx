import { use, useState } from "react";
import AvailableProducts from "./availableProduct/AvailableProducts";
import CardProducts from "./cardsProducts/CardProducts";

const Products = ({ productPromise, setCardCount }) => {
  const products = use(productPromise);
  const [selected, setSelected] = useState("Products");
  const [selectedCard, setSelectedCard] = useState([]);
  setCardCount(selectedCard.length);

  return (
    <section className="bg-white font-manrope">
      <div className="max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-4 text-[#101727]">
          Premium Digital Tools
        </h2>

        <p className="text-sm sm:text-md text-gray-400 max-w-2xl mx-auto text-center mb-6">
          Choose from our curated collection of premium digital products
          designed to boost your productivity and creativity.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-10">
          <button
            className={`btn rounded-full outline-none border-none w-full sm:w-auto ${selected === "Products" ? "bg-linear-to-r from-blue-500 to-purple-800" : "bg-gray-200 text-[#101727]"}`}
            onClick={() => setSelected("Products")}
          >
            Products
          </button>

          <button
            className={`btn rounded-full w-full outline-none border-none sm:w-auto ${selected === "Cards" ? "bg-linear-to-r from-blue-500 to-purple-800" : "bg-gray-200 text-[#101727]"}`}
            onClick={() => {
              setSelected("Cards");
            }}
          >
            Cards
          </button>
        </div>

        {selected === "Products" ? (
          <AvailableProducts
            products={products}
            selectedCard={selectedCard}
            setSelectedCard={setSelectedCard}
          />
        ) : (
          <CardProducts
            selectedCard={selectedCard}
            setSelectedCard={setSelectedCard}
          />
        )}
      </div>
    </section>
  );
};

export default Products;
