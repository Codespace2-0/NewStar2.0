import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Title from '../components/Title';

const stripePromise = loadStripe('pk_test_51RBybfPkFAHeA7HCedB4vCVaUTmoHnMrs9G8PQSxmB9uf7BwWkUk6aXHSx8cZQ4BH8N2UgYEHJJ7vZ96RBkNgod500q1Pk5kQf');

const CheckoutForm = ({ cartData, subtotal, discount, total }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { currency } = useContext(ShopContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [clientSecret, setClientSecret] = useState('');
  const [shippingInfo, setShippingInfo] = useState({
    name: '', email: '', address: '', city: '', state: '', postalCode: '', country: 'US',
  });
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const brandBlue = "#003366";

  useEffect(() => {
    if (total > 0) createPaymentIntent();
  }, [total]);

  const createPaymentIntent = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/payment/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total * 100,
          currency: currency === '$' ? 'usd' : 'lkr', // Updated for local context
          userId
        }),
      });
      const data = await response.json();
      if (data.success) setClientSecret(data.clientSecret);
    } catch (err) {
      setError('Payment gateway initialization failed.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);
    
    try {
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: { name: shippingInfo.name, email: shippingInfo.email },
        },
      });

      if (result.error) {
        setError(result.error.message);
      } else if (result.paymentIntent.status === 'succeeded') {
        const orderResponse = await fetch('http://localhost:5000/api/order/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId,
            products: cartData.map(item => ({
              productId: item._id, quantity: item.quantity, size: item.size, price: item.price
            })),
            shippingInfo,
            paymentInfo: {
              id: result.paymentIntent.id, status: result.paymentIntent.status,
              amount: result.paymentIntent.amount / 100, currency: result.paymentIntent.currency
            },
            totalAmount: total
          }),
        });

        const orderData = await orderResponse.json();
        if (orderData.success) {
          await fetch('http://localhost:5000/api/cart/clearCart', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId }),
          });
          navigate('/order-success', { state: { orderId: orderData.order._id, amount: total } });
        }
      }
    } catch (err) {
      setError('Transaction interrupted. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      {/* --- Shipping Section --- */}
      <section>
        <div className="mb-8 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-gray-300"></span>
            <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase text-gray-400">01. Shipping Details</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {['name', 'email', 'address', 'city', 'state', 'postalCode'].map((field) => (
            <div key={field} className={field === 'address' ? 'md:col-span-2' : ''}>
              <input
                type={field === 'email' ? 'email' : 'text'}
                name={field}
                placeholder={field.replace(/([A-Z])/g, ' $1').toUpperCase()}
                value={shippingInfo[field]}
                onChange={(e) => setShippingInfo(prev => ({ ...prev, [e.target.name]: e.target.value }))}
                className="w-full py-3 border-b border-gray-200 outline-none focus:border-[#003366] transition-all text-sm placeholder:text-gray-300 placeholder:text-[10px] placeholder:tracking-widest"
                required
              />
            </div>
          ))}
        </div>
      </section>

      {/* --- Payment Section --- */}
      <section>
        <div className="mb-8 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-gray-300"></span>
            <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase text-gray-400">02. Secure Payment</h3>
        </div>
        <div className="p-6 border border-gray-100 bg-[#FDFBF7] rounded-sm shadow-inner">
          <CardElement options={{
              style: { base: { fontSize: '14px', color: brandBlue, '::placeholder': { color: '#aab7c4' } } }
          }} />
        </div>
      </section>

      {/* --- Order Summary Card --- */}
      <div className="bg-[#F2EDE4] p-8 rounded-sm">
        <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase mb-6" style={{ color: brandBlue }}>Final Summary</h3>
        <div className="space-y-3 text-xs">
          <div className="flex justify-between text-gray-500">
            <span>SUBTOTAL</span>
            <span>{currency}{subtotal.toLocaleString()}.00</span>
          </div>
          <div className="flex justify-between text-red-400">
            <span>NEW STAR DISCOUNT</span>
            <span>-{currency}{discount.toLocaleString()}.00</span>
          </div>
          <div className="flex justify-between font-bold text-base pt-4 border-t border-gray-300 mt-4" style={{ color: brandBlue }}>
            <span className="tracking-widest">TOTAL</span>
            <span>{currency}{total.toLocaleString()}.00</span>
          </div>
        </div>
      </div>

      {error && <p className="text-red-500 text-[10px] font-bold tracking-widest text-center uppercase">{error}</p>}

      <button
        type="submit"
        disabled={!stripe || loading || total <= 0}
        className="w-full py-5 bg-[#003366] text-white text-[11px] font-bold tracking-[0.3em] hover:bg-black transition-all duration-500 shadow-2xl shadow-[#003366]/20 disabled:bg-gray-200"
      >
        {loading ? "AUTHORIZING..." : `COMPLETE PURCHASE — ${currency}${total.toLocaleString()}`}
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
  const discount = 10;
  const total = subtotal - discount;

  useEffect(() => {
    const fetchCheckout = async () => {
      if (!userId) { navigate('/login'); return; }
      try {
        const response = await fetch("http://localhost:5000/api/cart/getCart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        });
        const data = await response.json();
        const prodRes = await fetch("http://localhost:5000/api/product/list");
        const prodData = await prodRes.json();

        if (data.success && prodData.success) {
          let tempSub = 0;
          const processed = data.cart.products.map(item => {
            const info = prodData.products.find(p => p._id === (item.product._id || item.product));
            if (info) {
                tempSub += info.price * item.quantity;
                return { ...item, _id: info._id, price: info.price, name: info.name };
            }
            return null;
          }).filter(Boolean);
          setCartData(processed);
          setSubtotal(tempSub);
        }
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchCheckout();
  }, [userId]);

  if (loading) return <div className="text-center py-40 animate-pulse font-bold tracking-[0.5em] text-[#003366]">PREPARING CHECKOUT...</div>;

  return (
    <div className="pt-32 pb-20 px-4 sm:px-[10vw] lg:px-[20vw]">
      <div className="text-center mb-16">
        <Title text1={"SECURE"} text2={"CHECKOUT"} />
      </div>
      <Elements stripe={stripePromise}>
        <CheckoutForm cartData={cartData} subtotal={subtotal} discount={discount} total={total} />
      </Elements>
    </div>
  );
};

export default PlaceOrder;