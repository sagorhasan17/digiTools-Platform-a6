const StacsSection = () => {
  return (
    <div className="bg-linear-to-r from-blue-500 to-purple-800 mb-6 py-12 sm:py-14 font-manrope">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-around gap-8 md:gap-0 text-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold">50K+</h2>
            <p className="text-base sm:text-lg text-gray-100 mt-2">
              Active Users
            </p>
          </div>

          <div className="border-r-2 border-gray-300 h-12 mx-8 hidden md:block"></div>

          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold">200+</h2>
            <p className="text-base sm:text-lg text-gray-100 mt-2">
              Premium Tools
            </p>
          </div>

          <div className="border-r-2 border-gray-300 h-12 mx-8 hidden md:block"></div>

          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold">4.9/5</h2>
            <p className="text-base sm:text-lg text-gray-100 mt-2">Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StacsSection;
