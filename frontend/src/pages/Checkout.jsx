import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';

// Replace with your own Stripe publishable key
const stripePromise = loadStripe('pk_test_51RBybfPkFAHeA7HCedB4vCVaUTmoHnMrs9G8PQSxmB9uf7BwWkUk6aXHSx8cZQ4BH8N2UgYEHJJ7vZ96RBkNgod500q1Pk5kQf');

const CheckoutForm = ({ cartData, subtotal, discount, total }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { currency } = useContext(ShopContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [clientSecret, setClientSecret] = useState('');
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'US',
  });
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    // Create a payment intent on component mount
    if (total > 0) {
      createPaymentIntent();
    }
  }, [total]);

  const createPaymentIntent = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/payment/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: total * 100, // Stripe expects amount in cents
          currency: currency === '$' ? 'usd' : 'eur',
          userId
        }),
      });

      const data = await response.json();
      if (data.success) {
        setClientSecret(data.clientSecret);
      } else {
        setError(data.message || 'Failed to initialize payment');
      }
    } catch (err) {
      console.error('Payment intent error:', err);
      setError('Failed to initialize payment system');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    // Validate shipping information
    for (const [key, value] of Object.entries(shippingInfo)) {
      if (!value) {
        setError(`Please provide your ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return;
      }
    }

    setLoading(true);
    setError(null);

    try {
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: shippingInfo.name,
            email: shippingInfo.email,
          },
        },
        receipt_email: shippingInfo.email,
      });

      if (result.error) {
        setError(result.error.message);
      } else if (result.paymentIntent.status === 'succeeded') {
        // Payment successful, create order and clear cart
        const orderResponse = await fetch('http://localhost:5000/api/order/create', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId,
            products: cartData.map(item => ({
              productId: item._id,
              quantity: item.quantity,
              size: item.size,
              price: item.price
            })),
            shippingInfo,
            paymentInfo: {
              id: result.paymentIntent.id,
              status: result.paymentIntent.status,
              amount: result.paymentIntent.amount / 100,
              currency: result.paymentIntent.currency
            },
            totalAmount: total
          }),
        });

        const orderData = await orderResponse.json();
        
        if (orderData.success) {
          // Clear cart
          await fetch('http://localhost:5000/api/cart/clearCart', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId }),
          });
          
          // Redirect to success page
          navigate('/order-success', { 
            state: { 
              orderId: orderData.order._id,
              amount: total
            } 
          });
        } else {
          setError('Payment succeeded but failed to create order');
        }
      }
    } catch (err) {
      console.error('Payment error:', err);
      setError('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 mt-10">
      <div>
        <h3 className="text-xl font-semibold mb-4">Shipping Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={shippingInfo.name}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={shippingInfo.email}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={shippingInfo.address}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input
              type="text"
              name="city"
              value={shippingInfo.city}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">State/Province</label>
            <input
              type="text"
              name="state"
              value={shippingInfo.state}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
            <input
              type="text"
              name="postalCode"
              value={shippingInfo.postalCode}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
            <select
              name="country"
              value={shippingInfo.country}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md"
              required
            >
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="AU">Australia</option>
              {/* Add more countries as needed */}
            </select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Payment Information</h3>
        <div className="p-4 border rounded-md bg-gray-50">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-md">
        <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>{currency}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount:</span>
            <span>-{currency}{discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-semibold text-lg pt-2 border-t">
            <span>Total:</span>
            <span>{currency}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading || total <= 0}
        className={`w-full py-3 rounded-lg text-white font-medium ${
          !stripe || loading || total <= 0
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-black hover:bg-gray-800"
        }`}
      >
        {loading ? "Processing..." : `Pay ${currency}${total.toFixed(2)}`}
      </button>
    </form>
  );
};

const PlaceOrder = () => {
  const [cartData, setCartData] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const { currency } = useContext(ShopContext);
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const discount = 10; // Example discount
  const total = subtotal - discount;

  useEffect(() => {
    const fetchCartData = async () => {
      if (!userId) {
        navigate('/login');
        return;
      }

      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/api/cart/getCart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        });

        const data = await response.json();
        
        if (data.success && data.cart && data.cart.products) {
          // Process cart data
          const productsResponse = await fetch("http://localhost:5000/api/product/list");
          const productsData = await productsResponse.json();

          if (productsData.success) {
            let tempSubtotal = 0;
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
        } else {
          // Empty cart
          setCartData([]);
          navigate('/cart');
        }
      } catch (err) {
        console.error("Error fetching cart:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCartData();
  }, [userId, navigate]);

  if (loading) {
    return <div className="text-center py-20">Loading checkout...</div>;
  }

  if (cartData.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl mb-4">Your cart is empty</p>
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
    <div className="py-10 px-4 sm:px-8 lg:px-20">
      <h2 className="text-3xl font-bold mb-10 text-center">Checkout</h2>
      <div className="max-w-4xl mx-auto">
        <Elements stripe={stripePromise}>
          <CheckoutForm 
            cartData={cartData} 
            subtotal={subtotal} 
            discount={discount} 
            total={total} 
          />
        </Elements>
      </div>
    </div>
  );
};

export default PlaceOrder;