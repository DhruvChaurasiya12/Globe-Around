import { Link } from "react-router-dom";
import { BsGlobe2 } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { loginActions } from "../../store/loginSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Header1 = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const login = useSelector((store) => store.login);
  const handleLogin = () => navigate("/login");
  const handleLogout = () => dispatch(loginActions.toggleLogin());

  return (
    <header className="w-full bg-transparent z-50 border-b border-gray-200">
      <div className="flex items-center justify-between h-20 px-4 md:px-8">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-2 shrink-0">
          <BsGlobe2 className="text-3xl text-red-700" />
          <span className="text-2xl md:text-3xl font-extrabold text-gray-800 font-poppins">
            Globe
          </span>
          <span className="text-2xl md:text-3xl font-extrabold text-red-700 font-poppins">
            Around
          </span>
        </Link>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-6 text-gray-900">
          {login ? (
            <button
              className="text-base font-medium hover:text-red-700 transition-colors"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <button
              className="text-base font-medium hover:text-red-700 transition-colors"
              onClick={handleLogin}
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center bg-white shadow-md py-4 space-y-3">
          {login ? (
            <button
              className="text-base font-medium text-gray-700 hover:text-red-700 transition-colors"
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
            >
              Logout
            </button>
          ) : (
            <button
              className="text-base font-medium text-gray-700 hover:text-red-700 transition-colors"
              onClick={() => {
                handleLogin();
                setMenuOpen(false);
              }}
            >
              Sign In
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Header1;
