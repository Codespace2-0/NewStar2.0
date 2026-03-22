import { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Create a local state for the token so the Navbar re-renders when it changes
  const [token, setToken] = useState(localStorage.getItem("token"));

  const navigate = useNavigate();
  const location = useLocation(); // Used to watch for URL changes
  const { setShowSearch, getCartCount } = useContext(ShopContext);

  const maisonetteBlue = "#003366";

  // Update the local token state whenever the user navigates
  // This ensures that after login/logout, the Navbar updates immediately
  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    setToken(null); // Clear local state
    navigate("/");
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* --- ROW 1: UTILITY (Cream) --- */}
      <div className="bg-[#F2EDE4] flex items-center justify-between px-4 sm:px-[5vw] py-3 border-b border-gray-200">
        <Link to="/">
          <img className="w-28 md:w-32 h-auto" src={assets.logo} alt="Logo" />
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-5xl mx-16 relative">
          <input
            type="text"
            placeholder="Search for adorable outfits..."
            className="w-full bg-white border border-gray-300 px-6 py-3 rounded-full text-xs focus:outline-none focus:ring-1 focus:ring-gray-400 transition-all shadow-sm"
            onClick={() => {
              setShowSearch(true);
              navigate("/collection");
            }}
          />
          <img
            className="absolute right-5 w-4 opacity-40 cursor-pointer"
            src={assets.search_icon}
            alt="Search"
          />
        </div>

        <div className="flex items-center gap-10">
          {/* PROFILE ICON LOGIC */}
          <div className="group relative cursor-pointer">
            <img
              onClick={() => !token && navigate("/login")}
              className="w-4 opacity-80 hover:opacity-100 transition-all"
              src={assets.profile_icon}
              alt="Profile"
            />

            {/* Only show dropdown if token exists in local state */}
            {token && (
              <div className="invisible group-hover:visible absolute top-full right-0 pt-4 opacity-0 group-hover:opacity-100 transition-all z-50">
                <div className="flex flex-col w-44 py-3 bg-white shadow-2xl border border-gray-100 text-[11px] font-bold tracking-widest">
                  <p
                    onClick={() => navigate("/userprofile")}
                    className="px-5 py-2 hover:bg-gray-50 cursor-pointer"
                    style={{ color: maisonetteBlue }}
                  >
                    ACCOUNT
                  </p>
                  <p
                    onClick={() => navigate("/orders")}
                    className="px-5 py-2 hover:bg-gray-50 cursor-pointer"
                    style={{ color: maisonetteBlue }}
                  >
                    ORDERS
                  </p>
                  <p
                    onClick={logout}
                    className="px-5 py-2 text-red-600 border-t mt-1 cursor-pointer hover:bg-red-50"
                  >
                    LOGOUT
                  </p>
                </div>
              </div>
            )}
          </div>

          <Link to="/cart" className="relative hover:opacity-70 transition-all">
            <img className="w-4 opacity-80" src={assets.cart_icon} alt="Cart" />
            <AnimatePresence>
              {getCartCount() > 0 && (
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-4 h-4 flex items-center justify-center bg-[#003366] text-white rounded-full text-[8px] font-bold"
                >
                  {getCartCount()}
                </motion.p>
              )}
            </AnimatePresence>
          </Link>

          <img
            onClick={() => setVisible(true)}
            className="w-6 cursor-pointer lg:hidden"
            src={assets.menu_icon}
            alt="Menu"
          />
        </div>
      </div>

      {/* --- ROW 2: NAV --- */}
      <div
        className={`hidden lg:flex items-center justify-center transition-all duration-500 bg-white ${
          scrolled ? "py-4 shadow-md" : "py-4"
        }`}
      >
        <ul
          className="flex gap-24 text-[12px] font-semibold tracking-[0.4em]"
          style={{ color: maisonetteBlue }}
        >
          {["HOME", "COLLECTION", "ABOUT", "CONTACT"].map((item) => (
            <NavLink
              key={item}
              to={item === "HOME" ? "/" : `/${item.toLowerCase()}`}
              className="relative group flex flex-col items-center"
            >
              <p className="hover:opacity-50 transition-all duration-300 cursor-pointer">
                {item}
              </p>
              <span
                className="absolute -bottom-1 w-0 h-[1px] transition-all duration-500 group-hover:w-full"
                style={{ backgroundColor: maisonetteBlue }}
              />
            </NavLink>
          ))}
        </ul>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 bottom-0 bg-white z-[60] transition-all duration-700 ${
          visible ? "w-full" : "w-0 overflow-hidden"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-8 border-b bg-[#F2EDE4]">
            <img className="w-24" src={assets.logo} alt="Logo" />
            <p
              onClick={() => setVisible(false)}
              className="text-[11px] font-bold cursor-pointer tracking-widest"
              style={{ color: maisonetteBlue }}
            >
              CLOSE [X]
            </p>
          </div>
          <div
            className="flex flex-col items-center justify-center flex-1 gap-10 text-xl font-medium tracking-[0.3em]"
            style={{ color: maisonetteBlue }}
          >
            {["HOME", "COLLECTION", "ABOUT", "CONTACT"].map((item) => (
              <NavLink
                key={item}
                onClick={() => setVisible(false)}
                to={item === "HOME" ? "/" : `/${item.toLowerCase()}`}
              >
                {item}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
