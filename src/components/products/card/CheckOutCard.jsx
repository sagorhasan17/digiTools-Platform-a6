import { toast } from "react-toastify";

const CheckOutCard = ({ card, selectedCard, setSelectedCard }) => {
  const handleRemove = (cardToRemove) => {
    const afterRemoveSelected = selectedCard.filter(
      (filteredCard) => filteredCard.id !== cardToRemove.id,
    );
    setSelectedCard(afterRemoveSelected);
  };

  return (
    <div className="mb-6 p-4 border rounded-lg shadow-sm">
      {/* Item */}
      <div className="flex items-center justify-between bg-gray-100 rounded-xl p-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-xl">
            <img
              src={card.image}
              alt={card.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-800">{card.name}</h3>
            <p className="text-xs text-gray-500">${card.price.toFixed(1)}</p>
          </div>
        </div>

        <button
          onClick={() => {
            handleRemove(card);
            toast.error(`"${card.name}" removed from cart!`);
          }}
          className="text-red-500 text-sm hover:underline cursor-pointer"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CheckOutCard;
