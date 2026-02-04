import React from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminId');
    localStorage.removeItem('adminName');
    window.location.href = 'http://localhost:5173'; // Redirect to user home
  };

  return (
    <div
      className='fixed top-0 left-0 right-0 flex items-center py-2 px-[4%] justify-between border-b border-b-gray-200'
      onClick={() => navigate('/')}
    >
      <img className='w-[max(10%,80px)]' src={assets.logo} alt="" />
      <button
        onClick={(e) => {
          e.stopPropagation(); // Prevent parent div's onClick from firing
          handleLogout();
        }}
        className='px-5 py-2 text-xs text-white bg-gray-600 rounded-full sm:px-7 sm:py-2 sm:text-sm'
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
