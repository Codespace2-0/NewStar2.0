import React, { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { motion, AnimatePresence } from "framer-motion";

const ShoppingCart = () => {
  const { currency, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subtotal, setSubtotal] = useState(0);
  const discount = 0; 
  const userId = localStorage.getItem("userId");
  const brandBlue = "#003366";

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/cart/getCart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      const data = await response.json();
      if (data.success) {
        const productsResponse = await fetch("http://localhost:5000/api/product/list");
        const productsData = await productsResponse.json();

        if (productsData.success) {
          let tempSubtotal = 0;
          if (data.cart && Array.isArray(data.cart.products)) {
            const tempCartData = data.cart.products.map(item => {
              const productId = typeof item.product === 'object' ? item.product._id : item.product;
              const productInfo = productsData.products.find(p => p._id === productId);
              
              if (productInfo) {
                tempSubtotal += productInfo.price * item.quantity;
                return {
                  _id: productId,
                  size: item.size || "Default",
                  quantity: item.quantity,
                  name: productInfo.name,
                  price: productInfo.price,
                  image: productInfo.image
                };
              }
              return null;
            }).filter(Boolean);
            
            setCartData(tempCartData);
            setSubtotal(tempSubtotal);
          }
        }
      }
    } catch (err) {
      setError("Failed to load your collection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchCart();
    else setLoading(false);
  }, [userId]);

  const updateQuantity = async (productId, size, newQuantity) => {
    try {
      const endpoint = newQuantity <= 0 ? "removeFromCart" : "updateCartItem";
      const body = newQuantity <= 0 
        ? { userId, productId, size } 
        : { userId, productId, quantity: newQuantity, size };

      const response = await fetch(`http://localhost:5000/api/cart/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (data.success) fetchCart();
    } catch (err) {
      setError("Update failed. Please refresh.");
    }
  };

  if (!userId) {
    return (
      <div className="text-center py-40 bg-[#FDFBF7]">
        <p className="text-gray-400 italic font-serif mb-6">Your session has expired.</p>
        <button onClick={() => navigate('/login')} className="px-10 py-3 bg-[#003366] text-white text-[10px] font-bold tracking-[0.2em] uppercase">Sign In to View Cart</button>
      </div>
    );
  }

  if (loading) return <div className="text-center py-40 animate-pulse text-[#003366] tracking-widest font-bold">LOADING CART...</div>;

  return (
    <div className="pt-32 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] mb-20">
      
      <div className="text-center mb-12">
        <Title text1={"YOUR"} text2={"COLLECTION"} />
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* --- Cart Items List --- */}
        <div className="flex-1">
          {cartData.length > 0 ? (
            <div className="space-y-0">
              <AnimatePresence>
                {cartData.map((item, index) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    key={`${item._id}-${item.size}`} 
                    className="flex items-center justify-between gap-6 border-b border-gray-100 py-8 group"
                  >
                    <div className="flex items-center gap-6">
                      <img className="w-20 h-24 object-cover rounded-sm bg-gray-50" src={item.image && item.image[0]} alt={item.name} />
                      <div className="space-y-1">
                        <h3 className="text-xs font-bold tracking-widest uppercase" style={{ color: brandBlue }}>{item.name}</h3>
                        <p className="text-[10px] text-gray-400 font-bold tracking-tighter uppercase">Size: {item.size}</p>
                        <p className="text-sm font-light text-gray-600">{currency}{item.price.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center border border-gray-100 bg-white">
                        <button onClick={() => updateQuantity(item._id, item.size, item.quantity - 1)} className="px-3 py-1 hover:bg-gray-50 transition-colors">-</button>
                        <span className="px-4 text-[11px] font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)} className="px-3 py-1 hover:bg-gray-50 transition-colors">+</button>
                      </div>
                      <button onClick={() => updateQuantity(item._id, item.size, 0)} className="opacity-30 hover:opacity-100 transition-opacity">
                        <img src={assets.bin_icon} alt="Remove" className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-20 bg-[#FDFBF7] rounded-sm">
              <p className="text-gray-400 italic font-serif mb-8">Your star collection is currently empty.</p>
              <button onClick={() => navigate('/collection')} className="px-12 py-4 border border-[#003366] text-[#003366] text-[10px] font-bold tracking-[0.2em] hover:bg-[#003366] hover:text-white transition-all duration-500">CONTINUE SHOPPING</button>
            </div>
          )}
        </div>

        {/* --- Order Summary (Smart Sidebar) --- */}
        <div className="lg:w-[350px]">
          <div className="bg-[#F2EDE4] p-8 sticky top-32">
            <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase mb-8" style={{ color: brandBlue }}>Order Summary</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex justify-between text-gray-600">
                <span className="tracking-widest uppercase">Subtotal</span>
                <span>{currency}{subtotal.toLocaleString()}.00</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span className="tracking-widest uppercase">Shipping</span>
                <span className="italic font-serif">Calculated at next step</span>
              </div>
              
              <div className="pt-6 border-t border-gray-300 mt-6 flex justify-between items-end">
                <b className="text-[11px] tracking-[0.2em] uppercase" style={{ color: brandBlue }}>Estimated Total</b>
                <b className="text-xl" style={{ color: brandBlue }}>{currency}{(subtotal - discount).toLocaleString()}.00</b>
              </div>
            </div>

            <button
              onClick={() => navigate('/place-order')}
              disabled={cartData.length === 0}
              className={`mt-10 w-full py-4 text-[10px] font-bold tracking-[0.3em] transition-all duration-500 ${
                cartData.length === 0 
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                  : "bg-[#003366] text-white hover:opacity-80 shadow-xl shadow-[#003366]/10"
              }`}
            >
              PROCEED TO CHECKOUT
            </button>
            
            <div className="mt-8 flex justify-center gap-4 opacity-30">
                {/* Simplified payment icons placeholder */}
                <div className="w-8 h-5 bg-gray-400 rounded-sm"></div>
                <div className="w-8 h-5 bg-gray-400 rounded-sm"></div>
                <div className="w-8 h-5 bg-gray-400 rounded-sm"></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ShoppingCart;