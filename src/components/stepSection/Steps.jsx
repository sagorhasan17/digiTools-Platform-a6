import { FaBox, FaRocket, FaUser } from "react-icons/fa";

const Steps = () => {
  return (
    <section className="bg-white py-14 px-4 sm:px-6 lg:px-8 font-manrope">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#101727]">
          Get Started In 3 Steps
        </h2>

        <p className="mt-4 text-sm sm:text-base text-gray-500">
          Start using premium digital tools in minutes, not hours.
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="relative bg-white rounded-2xl border border-gray-200 shadow-sm px-8 py-14 flex flex-col items-center text-center hover:shadow-md transition duration-300">
            <div className="absolute top-5 right-5 h-10 w-10 rounded-full bg-linear-to-r from-blue-500 to-purple-800 text-white text-sm font-bold flex items-center justify-center">
              01
            </div>

            <div className="h-20 w-20 rounded-full bg-linear-to-r from-blue-500 to-purple-800 text-white flex items-center justify-center mb-8 text-3xl">
              <FaUser />
            </div>

            <h3 className="text-2xl font-bold text-[#101027] mb-4">
              Create Account
            </h3>

            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xs">
              Sign up for free in seconds. No credit card required to get started.
            </p>
          </div>

          {/* Card 2 */}
          <div className="relative bg-white rounded-2xl border border-gray-200 shadow-sm px-8 py-14 flex flex-col items-center text-center hover:shadow-md transition duration-300">
            <div className="absolute top-5 right-5 h-10 w-10 rounded-full bg-linear-to-r from-blue-500 to-purple-800 text-white text-sm font-bold flex items-center justify-center">
              02
            </div>

            <div className="h-20 w-20 rounded-full bg-linear-to-r from-blue-500 to-purple-800 text-white flex items-center justify-center mb-8 text-3xl">
              <FaBox />
            </div>

            <h3 className="text-2xl font-bold text-[#101027] mb-4">
              Choose Products
            </h3>

            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xs">
              Browse our catalog and select the tools that fit your needs.
            </p>
          </div>

          {/* Card 3 */}
          <div className="relative bg-white rounded-2xl border border-gray-200 shadow-sm px-8 py-14 flex flex-col items-center text-center hover:shadow-md transition duration-300">
            <div className="absolute top-5 right-5 h-10 w-10 rounded-full bg-linear-to-r from-blue-500 to-purple-800 text-white text-sm font-bold flex items-center justify-center">
              03
            </div>

            <div className="h-20 w-20 rounded-full bg-linear-to-r from-blue-500 to-purple-800 text-white flex items-center justify-center mb-8 text-3xl">
              <FaRocket />
            </div>

            <h3 className="text-2xl font-bold text-[#101027] mb-4">
              Start Creating
            </h3>

            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xs">
              Download and start using your premium tools immediately.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Steps;