import React, { useContext, useState, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';

const PlaceOrder = () => {
  const { currency, navigate } = useContext(ShopContext);
  const [method, setMethod] = useState('cod');
  const [cartData, setCartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subtotal, setSubtotal] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',  // Add email field
    address: '',
    city: '',
    state: '',  // Add state field
    postalCode: '',
    country: '',
    phone: ''
  });
  const discount = 0; // Same discount as in ShoppingCart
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

      if (data.success) {
        // Fetch all products to get full details
        const productsResponse = await fetch("http://localhost:5000/api/product/list");
        const productsData = await productsResponse.json();

        if (productsData.success) {
          // Calculate subtotal and prepare cart data
          let tempSubtotal = 0;

          if (data.cart && Array.isArray(data.cart.products)) {
            const tempCartData = data.cart.products.map(item => {
              if (!item.product) {
                return null;
              }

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
          } else {
            setCartData([]);
          }
        }
      } else {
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const placeOrder = async () => {
    // Validate form data
    for (const field in formData) {
      if (!formData[field]) {
        alert(`Please fill in your ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return;
      }
    }

    try {
      // Create order payload with the correct structure
      const orderPayload = {
        userId,
        items: cartData.map(item => ({
          productId: item._id,
          quantity: item.quantity,
          size: item.size,
          price: item.price  // Add price to each item
        })),
        shippingAddress: {
          name: formData.fullName,           // Changed from fullName to name
          email: formData.email || "user@example.com", // Add this field or collect it
          address: formData.address,
          city: formData.city,
          state: formData.state || formData.city, // Add state or default to city
          postalCode: formData.postalCode,
          country: formData.country,
          phone: formData.phone
        },
        paymentMethod: method,
        paymentInfo: {
          id: `${method}_${Date.now()}`,      // Generate a temporary ID
          status: "pending",                  // Default status
          amount: subtotal - discount,
          currency: currency === '$' ? 'usd' : 'eur' // Set based on currency
        },
        totalAmount: subtotal - discount
      };

      // Send order to backend
      const response = await fetch("http://localhost:5000/api/orders/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderPayload),
      });

      const data = await response.json();

      if (data.success) {
        // Clear cart after successful order
        await fetch("http://localhost:5000/api/cart/clearCart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId }),
        });

        // Redirect to order confirmation
        navigate('/order-success', { state: { orderId: data.orderId, amount: total } });
      } else {
        setError("Failed to place order: " + data.message);
      }
    } catch (err) {
      console.error("Order placement error:", err);
      setError("Failed to place order. Please try again.");
    }
  };

  const total = subtotal - discount;

  if (!userId) {
    return (
      <div className="text-center py-20">
        <p className="text-xl mb-4">Please log in to place an order</p>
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
    return <div className="text-center py-20">Loading checkout...</div>;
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

  if (cartData.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl mb-4">Your cart is empty. Please add items before checking out.</p>
        <button
          onClick={() => navigate('/shop')}
          className="bg-black text-white px-8 py-3 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="py-10 px-4 sm:px-8 lg:px-20 xl:px-40">
      <h2 className="text-4xl font-bold mb-10 text-center">Checkout</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Shipping Information */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
            <h3 className="text-2xl font-semibold mb-6">Shipping Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="phone">Phone Number</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-2" htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="postalCode">Postal Code</label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-2" htmlFor="country">Country</label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
                {/* Add this with the other form fields */}
                <div>
                  <label className="block text-gray-700 mb-2" htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2" htmlFor="state">State/Province</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-2xl font-semibold mb-6">Payment Method</h3>
            <div className="space-y-4">
              <div
                className={`border p-4 rounded-lg cursor-pointer flex items-center ${method === 'cod' ? 'border-black bg-gray-50' : ''}`}
                onClick={() => setMethod('cod')}
              >
                <input
                  type="radio"
                  id="cod"
                  name="paymentMethod"
                  checked={method === 'cod'}
                  onChange={() => setMethod('cod')}
                  className="mr-3"
                />
                <label htmlFor="cod" className="cursor-pointer flex-1">Cash on Delivery</label>
                <img src={assets.cod_icon || '/cash-icon.png'} alt="Cash on Delivery" className="w-8 h-8" />
              </div>

              <div
                className={`border p-4 rounded-lg cursor-pointer flex items-center ${method === 'card' ? 'border-black bg-gray-50' : ''}`}
                onClick={() => setMethod('card')}
              >
                <input
                  type="radio"
                  id="card"
                  name="paymentMethod"
                  checked={method === 'card'}
                  onChange={() => setMethod('card')}
                  className="mr-3"
                />
                <label htmlFor="card" className="cursor-pointer flex-1">Credit/Debit Card</label>
                <img src={assets.card_icon || '/card-icon.png'} alt="Card Payment" className="w-8 h-8" />
              </div>

              <div
                className={`border p-4 rounded-lg cursor-pointer flex items-center ${method === 'paypal' ? 'border-black bg-gray-50' : ''}`}
                onClick={() => setMethod('paypal')}
              >
                <input
                  type="radio"
                  id="paypal"
                  name="paymentMethod"
                  checked={method === 'paypal'}
                  onChange={() => setMethod('paypal')}
                  className="mr-3"
                />
                <label htmlFor="paypal" className="cursor-pointer flex-1">PayPal</label>
                <img src={assets.paypal_icon || '/paypal-icon.png'} alt="PayPal" className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
            <h3 className="text-2xl font-semibold mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
              {cartData.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex items-center">
                    <img
                      src={item.image && item.image[0]}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-md mr-4"
                    />
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">Size: {item.size} × {item.quantity}</p>
                    </div>
                  </div>
                  <span>{currency}{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span>{currency}{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Discount</span>
                <span>-{currency}{discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-4 mt-4">
                <span>Total</span>
                <span>{currency}{total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={placeOrder}
              className="mt-8 w-full py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Place Order
            </button>
            <button
              onClick={() => navigate('/cart')}
              className="mt-4 w-full py-3 border border-black text-black rounded-lg hover:bg-gray-100 transition"
            >
              Back to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;