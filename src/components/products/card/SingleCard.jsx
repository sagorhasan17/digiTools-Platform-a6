import { useState } from "react";
import { IoCheckmarkDoneCircleSharp } from "react-icons/io5";
import { toast } from "react-toastify";

const SingleCard = ({ product, selectedCard, setSelectedCard }) => {
  const [disabled, setDisabled] = useState(false);

  const handleAddToCart = () => {
    setDisabled(true);
    setSelectedCard(() => [...selectedCard, product]);
    toast.success(`"${product.name}" added to cart!`);
  };

  return (
    <div className="card w-96 bg-white shadow-md">
      <div className="card-body">
        <span
          className={`badge badge-md text-white rounded-full outline-none border-none self-start mb-2 ${
            product.tag === "new"
              ? "bg-green-500"
              : product.tag === "popular"
                ? "bg-yellow-500"
                : "bg-blue-500"
          }`}
        >
          {product.tag.toUpperCase()}
        </span>
        <div className="w-8 h-8 mb-3 mt-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <h2 className="text-3xl font-bold py-2 text-[#101727]">
            {product.name}
          </h2>
          <p className="text-sm text-gray-500">{product.description}</p>
          <span className="text-2xl font-bold py-2 text-[#101727]">
            {`$${product.price}/`}
            <span className="text-sm font-normal">{product.period}</span>{" "}
          </span>
        </div>
        <ul className="flex flex-col gap-2 text-xs text-[#101727]">
          {product.features.map((feature, ind) => (
            <li key={ind} className="flex items-center gap-2">
              <span>
                {" "}
                <IoCheckmarkDoneCircleSharp />{" "}
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <button
            onClick={() => handleAddToCart()}
            disabled={disabled}
            className={`btn btn-block rounded-full border-none outline-none transition-all duration-300 
      ${
        disabled
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : "bg-linear-to-r from-blue-500 to-purple-800 hover:opacity-90 cursor-pointer"
      }`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleCard;
