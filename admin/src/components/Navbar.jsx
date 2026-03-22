import React from "react";
import { assets } from "../assets/assets";

const Navbar = ({ setToken }) => {
  const brandBlue = "#003366";
  const brandCream = "#F2EDE4";

  const handleLogout = () => {
    // 1. Clear all Admin/Staff related storage
    localStorage.removeItem("adminToken");
    localStorage.removeItem("role");
    localStorage.setItem("adminName", ""); // Clear name if stored

    // 2. Update state to trigger re-render if setToken is passed
    if (setToken) {
      setToken("");
    }

    // 3. Force a redirect back to the Client/Shop Login page
    // This ensures the session is fully reset across both ports
    window.location.href = "http://localhost:5173/";
  };

  return (
    <nav
      className="flex items-center py-4 px-[5%] justify-between border-b border-gray-200 sticky top-0 z-50 shadow-sm"
      style={{ backgroundColor: brandCream }}
    >
      {/* Brand Logo Section */}
      <div className="flex items-center gap-4">
        <img
          className="w-24 md:w-32"
          src={assets.logo1}
          alt="New Star Boutique"
        />
        <div className="hidden sm:block h-6 w-[1px] bg-gray-400 opacity-30 mx-2"></div>
        <p
          className="hidden sm:block text-[11px] font-bold tracking-[0.3em] uppercase"
          style={{ color: brandBlue }}
        >
          ADMIN PANEL
        </p>
      </div>

      {/* Action Section */}
      <div className="flex items-center gap-6">
        {/* Darker placeholder-style text for secondary info */}
        <p className="hidden md:block text-[10px] font-medium tracking-widest text-gray-900 uppercase">
          System Status: <span className="text-green-600">Active</span>
        </p>

        <button
          onClick={handleLogout}
          className="transition-all duration-300 px-8 py-2.5 rounded-none text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white border"
          style={{
            backgroundColor: brandBlue,
            color: "white",
            borderColor: brandBlue,
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
