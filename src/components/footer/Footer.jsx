import {
  FaFacebook,
  FaInstagram,
  FaRegCopyright,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#101727] text-gray-300 pt-16 pb-6 font-manrope">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 text-center sm:text-left">
          {/* DigiApp Section   */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">DigiApp</h2>
            <p className="text-sm leading-relaxed text-gray-400 max-w-md mx-auto sm:mx-0 pr-0 md:pr-22">
              Premium digital tools for creators, professionals, and businesses.
              Work smarter with our suite of powerful tools.
            </p>
          </div>

          {/* Product Section */}
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Features</li>
              <li className="hover:text-white cursor-pointer">Pricing</li>
              <li className="hover:text-white cursor-pointer">Templates</li>
              <li className="hover:text-white cursor-pointer">Integrations</li>
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">About</li>
              <li className="hover:text-white cursor-pointer">Blog</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Press</li>
            </ul>
          </div>

          {/* Resources Section */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Documentation</li>
              <li className="hover:text-white cursor-pointer">Help Center</li>
              <li className="hover:text-white cursor-pointer">Community</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* social link section */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-white font-semibold mb-4">Social Links</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-xl text-black hover:scale-110 transition"
              >
                <FaFacebook />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-xl text-black hover:scale-110 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-xl text-black hover:scale-110 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 my-8"></div>

        {/* copyright section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4 text-center md:text-left">
          <span className="flex items-center gap-1">
            <FaRegCopyright />
            <p> Copyright 2026 DigiApp. All rights reserved.</p>
          </span>

          <div className="flex flex-wrap justify-center md:justify-end gap-6">
            <span className="hover:text-white cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-white cursor-pointer">
              Terms of Service
            </span>
            <span className="hover:text-white cursor-pointer">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
