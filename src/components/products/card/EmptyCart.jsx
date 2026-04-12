import { FiShoppingCart } from "react-icons/fi";

const EmptyCart = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl p-8 relative overflow-hidden">
        <div className="mx-auto w-20 h-20 flex items-center justify-center rounded-2xl bg-linear-to-r from-blue-500 to-purple-700 text-white text-3xl mb-6">
          <FiShoppingCart />
        </div>
        <h2 className="text-2xl font-bold text-[#101727] mb-2">
          Your Cart is Empty...
        </h2>
      </div>
    </div>
  );
};

export default EmptyCart;
