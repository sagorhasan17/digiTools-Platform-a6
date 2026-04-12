const Loader = () => {
  return (
    <div className="min-h-75 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-5">
        {/* Outer Glow Ring */}
        <div className="relative flex items-center justify-center">
          <div className="absolute h-24 w-24 rounded-full bg-blue-500/20 blur-2xl animate-pulse"></div>

          {/* Spinner */}
          <div className="h-20 w-20 rounded-full border-[6px] border-gray-200 border-t-blue-600 animate-spin"></div>

          {/* Inner Dot */}
          <div className="absolute h-4 w-4 rounded-full bg-blue-600 shadow-lg shadow-blue-500/50"></div>
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-800 tracking-wide">
            Loading...
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Please wait while we fetch your data
          </p>
        </div>

        {/* Animated Dots */}
        <div className="flex gap-2 mt-1">
          <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce"></span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
