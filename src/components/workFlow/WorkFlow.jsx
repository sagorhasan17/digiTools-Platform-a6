const WorkFlow = () => {
  return (
    <section className="bg-linear-to-r from-blue-500 to-purple-800 py-16 sm:py-20 md:py-24 px-4 sm:px-6 font-manrope">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug sm:leading-tight">
          Ready To Transform Your Workflow?
        </h2>

        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed px-2 sm:px-0">
          Join thousands of professionals who are already using Digitools to
          work smarter.
          <br className="hidden sm:block" />
          Start your free trial today.
        </p>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-white text-[#9215F9] font-semibold px-7 py-3 rounded-full shadow-md hover:scale-105 transition duration-300 cursor-pointer">
            Explore Products
          </button>

          <button className="w-full sm:w-auto border border-white text-white font-semibold px-7 py-3 rounded-full hover:bg-white hover:text-[#6A35FF] transition duration-300 cursor-pointer">
            View Pricing
          </button>
        </div>

        <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-white/80 font-medium px-2 sm:px-0 leading-relaxed">
          14-day free trial • No credit card required • Cancel anytime
        </p>
      </div>
    </section>
  );
};

export default WorkFlow;
