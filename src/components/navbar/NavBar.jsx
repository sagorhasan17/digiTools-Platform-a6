import { IoCartOutline } from "react-icons/io5";

const NavBar = ({ cardCount }) => {
  return (
    <div className="bg-gray-100 font-manrope">
      <div className="container mx-auto w-10/12">
        <div className="navbar bg-white text-black">
          <div className="navbar-start">
            <div className="dropdown -ml-10 pr-1">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-gray-100 rounded-md z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <a>Products</a>
                </li>
                <li>
                  <a>Features</a>
                </li>
                <li>
                  <a>Pricing</a>
                </li>
                <li>
                  <a>Testimonials</a>
                </li>
                <li>
                  <a>FAQ</a>
                </li>
              </ul>
            </div>
            <div>
              <a className="btn pl-0 border-none -ml-4 md:ml-0 shadow-none uppercase md:text-3xl text-2xl font-extrabold bg-linear-to-r from-blue-500 to-purple-800 bg-clip-text text-transparent">
                <span>DigiApp</span>
              </a>
            </div>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 text-lg font-semibold">
              <li>
                <a>Products</a>
              </li>
              <li>
                <a>Features</a>
              </li>
              <li>
                <a>Pricing</a>
              </li>
              <li>
                <a>Testimonials</a>
              </li>
              <li>
                <a>FAQ</a>
              </li>
            </ul>
          </div>
          <div className="navbar-end gap-1 pr-0">
            <div className="flex items-center gap-2">
              <div className="relative">
                <IoCartOutline className="text-4xl flex items-center justify-center" />
                {cardCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full px-1 text-xs">
                    {cardCount}
                  </span>
                )}
              </div>
              <button className="rounded-full cursor-pointer text-black outline-none border-none md:text-xl text-md flex gap-2 items-center font-semibold">
                Login
              </button>
              <button className="btn btn-ghost bg-linear-to-l from-purple-500 to-blue-500 rounded-full text-white outline-none md:text-xl px-3 text-md border-none font-semibold">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
