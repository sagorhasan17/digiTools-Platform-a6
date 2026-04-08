import { MdDone } from "react-icons/md";

const PricingSection = () => {
  return (
    <section className="bg-white py-20 px-4 font-manrope">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#101727]">
          Simple, Transparent Pricing
        </h2>
        <p className="text-sm md:text-base text-gray-500 mt-3">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 items-center">
          {/* Starter */}
          <div className="bg-white h-full border border-gray-200 rounded-2xl p-7 text-left shadow-sm hover:shadow-md transition duration-300">
            <h3 className="text-xl font-bold text-[#101727]">Starter</h3>
            <p className="text-sm text-gray-500 mt-1">
              Perfect for getting started
            </p>

            <div className="mt-6 flex items-end gap-1">
              <span className="text-4xl font-extrabold text-[#101727]">$0</span>
              <span className="text-gray-500 mb-1">/Month</span>
            </div>

            <ul className="mt-6 space-y-3 md:mb-16 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                Access to 10 free tools
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                Basic templates
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                Community support
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                1 project per month
              </li>
            </ul>

            <button className="mt-8 w-full cursor-pointer rounded-full bg-linear-to-r from-blue-500 to-purple-800 text-white font-semibold py-3 hover:opacity-90 transition">
              Get Started Free
            </button>
          </div>

          {/* Pro */}
          <div className="relative bg-linear-to-b from-blue-500 to-purple-800 rounded-2xl p-7 text-left shadow-xl hover:shadow-2xl transition duration-300 scale-100 md:scale-105">
            {/* Badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-yellow-500 text-[11px] font-semibold text-[#101727] px-3 py-1 rounded-full shadow">
                Most Popular
              </span>
            </div>

            <h3 className="text-xl font-bold text-white">Pro</h3>
            <p className="text-sm text-purple-100 mt-1">
              Best for professionals
            </p>

            <div className="mt-6 flex items-end gap-1">
              <span className="text-4xl font-extrabold text-white">$29</span>
              <span className="text-purple-100 mb-1">/Month</span>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-white">
              <li className="flex items-center gap-2">
                <span className="text-white">
                  <MdDone />
                </span>{" "}
                Access to all premium tools
              </li>
              <li className="flex items-center gap-2">
                <span className="text-white">
                  <MdDone />
                </span>{" "}
                Unlimited templates
              </li>
              <li className="flex items-center gap-2">
                <span className="text-white">
                  <MdDone />
                </span>{" "}
                Priority support
              </li>
              <li className="flex items-center gap-2">
                <span className="text-white">
                  <MdDone />
                </span>{" "}
                Unlimited projects
              </li>
              <li className="flex items-center gap-2">
                <span className="text-white">
                  <MdDone />
                </span>{" "}
                Cloud sync
              </li>
              <li className="flex items-center gap-2">
                <span className="text-white">
                  <MdDone />
                </span>{" "}
                Advanced analytics
              </li>
            </ul>

            <button className="mt-8 w-full cursor-pointer rounded-full bg-white text-blue-500 font-semibold py-3 hover:bg-gray-100 transition">
              Start Pro Trial
            </button>
          </div>

          {/* Enterprise */}
          <div className="bg-white h-full  border border-gray-200 rounded-2xl p-7 text-left shadow-sm hover:shadow-md transition duration-300">
            <h3 className="text-xl font-bold text-[#111827]">Enterprise</h3>
            <p className="text-sm text-gray-500 mt-1">
              For teams and businesses
            </p>

            <div className="mt-6 flex items-end gap-1">
              <span className="text-4xl font-extrabold text-[#111827]">
                $99
              </span>
              <span className="text-gray-500 mb-1">/Month</span>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                Everything in Pro
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                Team collaboration
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                Custom integrations
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                Dedicated support
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                SLA guarantee
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <MdDone />
                </span>{" "}
                Custom branding
              </li>
            </ul>

            <button className="mt-8 w-full cursor-pointer rounded-full bg-linear-to-r from-blue-500 to-purple-800 text-white font-semibold py-3 hover:opacity-90 transition">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
