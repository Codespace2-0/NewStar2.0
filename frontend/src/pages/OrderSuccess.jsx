import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currency } = useContext(ShopContext);
  
  // Get order details from location state
  const orderId = location.state?.orderId || 'N/A';
  const amount = location.state?.amount || 0;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Payment Successful and Mail has been sent to your Email!</h1>
      <p className="text-gray-600 text-center max-w-md mb-8">
        Thank you for your purchase. Your order has been successfully placed and will be processed shortly.
      </p>
      
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm mb-8 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Order Details</h2>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Order ID:</span>
          <span className="font-medium">{orderId}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Amount Paid:</span>
          <span className="font-medium">{currency}{amount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Status:</span>
          <span className="text-green-600 font-medium">Confirmed</span>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate('/orders')}
          className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          View Orders
        </button>
        <button
          onClick={() => navigate('/')}
          className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;