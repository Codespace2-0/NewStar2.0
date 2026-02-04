import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { FaTrashAlt } from "react-icons/fa";

const ShoppingCart = () => {
  const { currency, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subtotal, setSubtotal] = useState(0);
  const discount = 0; // Example discount value
  const userId = localStorage.getItem("userId");
  
  // Fetch cart data
  const fetchCart = async () => {
    try {
      setLoading(true);
      
      const response = await fetch("http://localhost:5000/api/cart/getCart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      const data = await response.json();
      console.log("Cart data:", data);

      if (data.success) {
        // Fetch all products to get full details
        const productsResponse = await fetch("http://localhost:5000/api/product/list");
        const productsData = await productsResponse.json();
        console.log("Products data:", productsData);

        if (productsData.success) {
          setProducts(productsData.products);

          // Calculate subtotal and prepare cart data
          let tempSubtotal = 0;
          
          // Check if cart exists and has products array
          if (data.cart && Array.isArray(data.cart.products)) {
            const tempCartData = data.cart.products.map(item => {
              // Make sure product data exists and is in the expected format
              if (!item.product) {
                console.warn("Invalid product item in cart:", item);
                return null;
              }
              
              // Find full product info by ID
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
            }).filter(Boolean); // Remove any null items
            
            setCartData(tempCartData);
            setSubtotal(tempSubtotal);
          } else {
            console.log("Empty cart or invalid cart format:", data.cart);
            setCartData([]);
          }
        }
      } else {
        console.error("Failed to fetch cart:", data.message);
        setError("Failed to load cart: " + data.message);
      }
    } catch (err) {
      console.error("Cart fetch error:", err);
      setError("Failed to load cart. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchCart();
    } else {
      setLoading(false);
    }
  }, [userId]);

  // Update quantity function
  const updateQuantity = async (productId, size, newQuantity) => {
    try {
      if (newQuantity <= 0) {
        // Remove item from cart
        const response = await fetch("http://localhost:5000/api/cart/removeFromCart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId,
            productId,
            size // Include size in removal request
          }),
        });

        const data = await response.json();
        if (data.success) {
          fetchCart(); // Refresh cart after removing item
        } else {
          setError(data.message || "Failed to remove item");
        }
      } else {
        // Update item quantity
        const response = await fetch("http://localhost:5000/api/cart/updateCartItem", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId,
            productId,
            quantity: newQuantity,
            size // Include size in update request
          }),
        });

        const data = await response.json();
        if (data.success) {
          fetchCart(); // Refresh cart after updating
        } else {
          setError(data.message || "Failed to update item");
        }
      }
    } catch (err) {
      console.error("Update quantity error:", err);
      setError("Failed to update cart. Please try again.");
    }
  };

  const total = subtotal - discount;

  if (!userId) {
    return (
      <div className="text-center py-20">
        <p className="text-xl mb-4">Please log in to view your cart</p>
        <button 
          onClick={() => navigate('/login')}
          className="bg-black text-white px-8 py-3 rounded-lg"
        >
          Go to Login
        </button>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center py-20">Loading your cart...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error}</p>
        <button 
          onClick={fetchCart}
          className="bg-black text-white px-8 py-3 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="py-32 px-4 sm:px-8 lg:px-20 xl:px-40">
      <h2 className="text-4xl font-bold mb-10 text-center dark:text-gray-200">Shopping Cart</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 ">
        {/* Cart Items */}
        <div className="lg:col-span-2 bg-black bg-opacity-20 dark:bg-white dark:bg-opacity-20 p-6 rounded-xl shadow-sm">
          {cartData.length > 0 ? (
            cartData.map((item, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b py-6">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img className="w-24 h-24 object-cover rounded-lg" src={item.image && item.image[0]} alt={item.name} />
                  <div>
                    <h3 className="text-xl font-semibold  dark:text-gray-100">{item.name}</h3>
                    <p className="text-sm text-black-700 dark:text-gray-100">Price: {currency}{item.price}</p>
                    <p className="text-sm text-black-700 dark:text-gray-100">Size: {item.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 dark:text-gray-100">
                  <button onClick={() => updateQuantity(item._id, item.size, item.quantity - 1)} className="px-3  bg-white  dark:bg-gray-600 rounded">-</button>
                  <span className="px-4 w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)} className="px-3  bg-white dark:bg-gray-600 rounded">+</button>
                </div>
                <button onClick={() => updateQuantity(item._id, item.size, 0)}>
                <FaTrashAlt className="text-red-700 w-5 h-5 hover:text-red-800 transition" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500 mb-6 dark:text-gray-100">Your cart is empty.</p>
              <button 
                onClick={() => navigate('/')}
                className="bg-black text-white px-8 py-3 rounded-lg"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* Order Summary - No changes needed here */}
        <div className="bg-black bg-opacity-20 dark:bg-white dark:bg-opacity-20 h-fit p-6 rounded-xl shadow-sm">
          <h3 className="text-2xl font-semibold mb-6 dark:text-gray-200">Order Summary</h3>
          <div className="flex justify-between mb-4">
            <span className="text-gray-600 dark:text-gray-200">Subtotal</span>
            <span className="dark:text-gray-200">{currency}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span className="text-gray-600 dark:text-gray-200">Discount</span>
            <span className="dark:text-gray-200">-{currency}{discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-4">
            <span className="dark:text-gray-200">Total</span>
            <span className="dark:text-gray-200">{currency}{total.toFixed(2)}</span>
          </div>
          <button
            onClick={() => navigate('/place-order')}
            className={`mt-8 w-full py-3 rounded-lg transition ${
              cartData.length === 0 
                ? "bg-white text-gray-500 dark:text-black cursor-not-allowed" 
                : "bg-black text-white hover:bg-gray-800 dark:hover:bg-gray-200 dark:hover:text-black"
            }`}
            disabled={cartData.length === 0}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;