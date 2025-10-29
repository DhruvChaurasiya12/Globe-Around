import { Link, useNavigate } from "react-router-dom";
import { IoSearch } from "react-icons/io5";
import { useSelector } from "react-redux";
import { useRef, useState } from "react";

const Header2 = () => {
  const login = useSelector((store) => store.login);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (event) => {
    if (event.key === "Enter") {
      const query = event.target.value.trim();
      if (query) {
        navigate(`/search/${query.toLowerCase()}`);
        event.target.value = "";
      }
    }
  };

  const handleButtonClick = () => {
    const query = inputRef.current?.value.trim();
    if (query) {
      navigate(`/search/${query.toLowerCase()}`);
      inputRef.current.value = "";
    }
  };

  const navItems = [
    "Health",
    "Technology",
    "Politics",
    "Sports",
    "Business",
    "Entertainment",
    "Science",
    "World",
  ];

  return (
    <>
      {login && (
        <>
          <header className="relative">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center justify-center flex-wrap gap-6 text-base font-semibold text-gray-800 px-4">
              <span className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-wide font-poppins border-x-4 border-red-700 px-4">
                Top Searches
              </span>

              {navItems.map((item) => (
                <Link
                  key={item}
                  to={`/search/${item.toLowerCase()}`}
                  className="relative hover:text-blue-800 after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-0 after:h-0.5 after:bg-linear-to-r from-orange-500 to-pink-500 hover:after:w-full after:transition-all after:duration-300"
                >
                  {item}
                </Link>
              ))}

              {/* Search Bar */}
              <div className="flex items-center bg-transparent backdrop-blur-md px-3 py-1.5 border-b">
                <input
                  type="text"
                  ref={inputRef}
                  placeholder="Search news..."
                  className="bg-transparent outline-none text-base w-40 md:w-56 placeholder-gray-500"
                  onKeyDown={handleSearch}
                />
                <button onClick={handleButtonClick}>
                  <IoSearch className="text-gray-500 text-lg mr-2 shrink-0" />
                </button>
              </div>
            </nav>

            {/* Mobile Header */}
            <div className="md:hidden flex flex-col gap-2 px-4 py-3">
              {/* Top Row: Logo + Search */}
              <div className="flex justify-between items-center">
                <span className="text-xl font-extrabold text-gray-800 border-x-4 border-red-700 px-3">
                  Top Searches
                </span>

                <div className="flex items-center bg-transparent border-b ml-2 flex-1 max-w-[60%]">
                  <input
                    type="text"
                    ref={inputRef}
                    placeholder="Search..."
                    className="bg-transparent outline-none text-base w-full placeholder-gray-500"
                    onKeyDown={handleSearch}
                  />
                  <button onClick={handleButtonClick}>
                    <IoSearch className="text-gray-600 text-lg shrink-0" />
                  </button>
                </div>
              </div>

              {/* Scrollable Nav Items */}
              <div className="flex gap-4 overflow-x-auto scrollbar-hide py-2">
                {navItems.map((item) => (
                  <Link
                    key={item}
                    to={`/search/${item.toLowerCase()}`}
                    className="text-gray-800 text-base whitespace-nowrap hover:text-blue-700"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </header>

          <hr className="my-4 border-gray-300" />
        </>
      )}
    </>
  );
};

export default Header2;
