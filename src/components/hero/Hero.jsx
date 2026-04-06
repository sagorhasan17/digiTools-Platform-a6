import banner from "../../assets/banner.png";
const Hero = () => {
  return (
    <div className="hero bg-gray-100 min-h-screen font-manrope">
      <div className="container mx-auto w-11/12 lg:w-10/12 px-2 sm:px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 pt-10 lg:pt-0 min-h-screen">
          <div className="w-full lg:w-1/2">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E1E7FF] text-sm sm:text-md font-semibold text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse bg-linear-to-r from-blue-500 to-purple-800 text-transparent" />
                New: AI-Powered Tools Available
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold pt-2 text-[#101727]">
              Box Office News!
            </h1>

            <h2 className="pt-2 pb-4 font-extrabold text-4xl sm:text-5xl lg:text-7xl leading-tight text-[#101727]">
              Supercharge Your <br /> Digital Workflow
            </h2>

            <p className="pb-2 text-sm sm:text-md lg:text-md text-gray-600 leading-relaxed">
              Access premium AI tools, design assets, templates, and
              productivity <br className="hidden sm:block" />
              software—all in one place. Start creating faster today.{" "}
              <br className="hidden sm:block" />
              Explore Products
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-3">
              <button className="btn btn-primary rounded-full bg-linear-to-r from-blue-500 to-purple-800 w-full sm:w-auto">
                Explore Products
              </button>

              <button className="btn btn-primary rounded-full bg-linear-to-r from-blue-500 to-purple-800 bg-clip-text text-transparent w-full sm:w-auto">
                Watch Demo
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={banner}
              className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl rounded-lg"
              alt="Banner"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
