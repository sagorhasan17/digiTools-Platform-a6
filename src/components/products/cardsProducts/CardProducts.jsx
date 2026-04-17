import { toast } from "react-toastify";
import CheckOutCard from "../card/CheckOutCard";
import EmptyCart from "../card/EmptyCart";

const CardProducts = ({ selectedCard, setSelectedCard }) => {
  const isEmpty = selectedCard.length === 0;
  const totalPrice = selectedCard.reduce(
    (total, card) => total + card.price,
    0,
  );


  return (
    <div className="min-h-screen bg-gray-100 font-manrope">
      <div className="container mx-auto rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Your Cart</h2>
        {isEmpty && <EmptyCart />}
        <div className={`${isEmpty ? "hidden" : ""}`}>
          {selectedCard.map((card, index) => (
            <CheckOutCard
              key={index}
              card={card}
              selectedCard={selectedCard}
              setSelectedCard={setSelectedCard}
            />
          ))}
          {/* Total */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-gray-500">Total:</span>
            <span className="text-lg font-semibold text-gray-800">
              ${totalPrice.toFixed(1)}
            </span>
          </div>
          <button
            onClick={() => {
              setSelectedCard([]);
              toast.info("Checkout successful! Your cart has been cleared.");
            }}
            className="w-full py-3 rounded-full text-white font-medium bg-linear-to-r from-purple-500 to-indigo-500 hover:opacity-90 transition cursor-pointer"
          >
            Proceed To Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardProducts;
