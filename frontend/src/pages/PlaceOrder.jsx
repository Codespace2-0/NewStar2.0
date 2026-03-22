import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import { motion, AnimatePresence } from "framer-motion";

const initialFormData = {
  fullName: "",
  email: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  phone: "",
};

const fieldLabels = {
  fullName: "full name",
  email: "email address",
  phone: "phone number",
  address: "address",
  city: "city",
  state: "state",
  postalCode: "postal code",
  country: "country",
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9+\-\s()]{7,20}$/;
const locationRegex = /^[A-Za-z\s.'-]{2,}$/;
const postalCodeRegex = /^[A-Za-z0-9\s-]{3,12}$/;

const validateField = (name, value) => {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return `Please enter your ${fieldLabels[name]}.`;
  }

  switch (name) {
    case "fullName":
      if (trimmedValue.length < 3) {
        return "Full name must be at least 3 characters.";
      }
      if (!/^[A-Za-z\s.'-]+$/.test(trimmedValue)) {
        return "Full name can only contain letters and common punctuation.";
      }
      break;
    case "email":
      if (!emailRegex.test(trimmedValue)) {
        return "Please enter a valid email address.";
      }
      break;
    case "phone":
      if (!phoneRegex.test(trimmedValue)) {
        return "Please enter a valid phone number.";
      }
      break;
    case "address":
      if (trimmedValue.length < 5) {
        return "Address must be at least 5 characters.";
      }
      break;
    case "city":
    case "state":
    case "country":
      if (!locationRegex.test(trimmedValue)) {
        return `Please enter a valid ${fieldLabels[name]}.`;
      }
      break;
    case "postalCode":
      if (!postalCodeRegex.test(trimmedValue)) {
        return "Please enter a valid postal code.";
      }
      break;
    default:
      break;
  }

  return "";
};

const validateForm = (values) => {
  const nextErrors = {};

  Object.keys(values).forEach((field) => {
    const message = validateField(field, values[field]);
    if (message) {
      nextErrors[field] = message;
    }
  });

  return nextErrors;
};

const PlaceOrder = () => {
  const { currency, navigate } = useContext(ShopContext);
  const [method, setMethod] = useState("cod");
  const [cartData, setCartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subtotal, setSubtotal] = useState(0);
  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});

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
        const productsResponse = await fetch(
          "http://localhost:5000/api/product/list",
        );
        const productsData = await productsResponse.json();

        if (productsData.success) {
          let tempSubtotal = 0;
          if (data.cart && Array.isArray(data.cart.products)) {
            const tempCartData = data.cart.products
              .map((item) => {
                const productId =
                  typeof item.product === "object"
                    ? item.product._id
                    : item.product;
                const productInfo = productsData.products.find(
                  (p) => p._id === productId,
                );
                if (productInfo) {
                  tempSubtotal += productInfo.price * item.quantity;
                  return {
                    ...item,
                    _id: productId,
                    name: productInfo.name,
                    price: productInfo.price,
                    image: productInfo.image,
                  };
                }
                return null;
              })
              .filter(Boolean);
            setCartData(tempCartData);
            setSubtotal(tempSubtotal);
          }
        }
      }
    } catch (err) {
      setError("Failed to initialize checkout.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    userId ? fetchCart() : setLoading(false);
  }, [userId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touchedFields[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
      }));
    }
  };

  const handleInputBlur = (e) => {
    const { name, value } = e.target;
    setTouchedFields((prev) => ({ ...prev, [name]: true }));
    setFieldErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const placeOrder = async () => {
    if (!userId) {
      setError("Please log in before placing your order.");
      return;
    }

    if (!cartData.length) {
      setError("Your cart is empty. Add items before placing an order.");
      return;
    }

    const trimmedFormData = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, value.trim()]),
    );
    const validationErrors = validateForm(trimmedFormData);

    setFieldErrors(validationErrors);
    setTouchedFields(
      Object.keys(trimmedFormData).reduce(
        (acc, field) => ({ ...acc, [field]: true }),
        {},
      ),
    );

    if (Object.keys(validationErrors).length) {
      setError("Please correct the highlighted checkout fields.");
      return;
    }

    setError(null);

    try {
      const orderPayload = {
        userId,
        items: cartData.map((item) => ({
          productId: item._id,
          quantity: item.quantity,
          size: item.size,
          price: item.price,
        })),
        shippingAddress: {
          ...trimmedFormData,
          name: trimmedFormData.fullName,
        },
        paymentMethod: method,
        paymentInfo: {
          id: `${method}_${Date.now()}`,
          status: "pending",
          amount: subtotal - discount,
          currency: currency === "$" ? "usd" : "lkr",
        },
        totalAmount: subtotal - discount,
      };

      const response = await fetch("http://localhost:5000/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });
      const data = await response.json();

      if (data.success) {
        await fetch("http://localhost:5000/api/cart/clearCart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        });
        navigate("/order-success", {
          state: { orderId: data.orderId, amount: subtotal - discount },
        });
      } else {
        setError(data.message || "Order placement failed.");
      }
    } catch (err) {
      setError("Order placement failed.");
    }
  };

  if (loading)
    return (
      <div className="text-center py-40 animate-pulse text-[#003366] font-bold tracking-widest">
        PREPARING YOUR ORDER...
      </div>
    );

  return (
    <div className="pt-32 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] mb-20">
      <div className="text-center mb-16">
        <Title text1={"SECURE"} text2={"CHECKOUT"} />
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* --- Left Side: Forms --- */}
        <div className="flex-1 space-y-12">
          {/* 1. Shipping Section */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-8 h-[1px] bg-gray-500"></span>
              <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase text-gray-500">
                01. Delivery Details
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {[
                "fullName",
                "email",
                "phone",
                "address",
                "city",
                "state",
                "postalCode",
                "country",
              ].map((field) => (
                <div
                  key={field}
                  className={field === "address" ? "md:col-span-2" : ""}
                >
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    placeholder={field.replace(/([A-Z])/g, " $1").toUpperCase()}
                    value={formData[field]}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    inputMode={
                      field === "phone"
                        ? "tel"
                        : field === "postalCode"
                          ? "text"
                          : undefined
                    }
                    className={`w-full py-3 border-b outline-none focus:border-[#003366] transition-all text-sm placeholder:text-gray-500 placeholder:text-[10px] placeholder:tracking-widest ${
                      fieldErrors[field] && touchedFields[field]
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  />
                  {fieldErrors[field] && touchedFields[field] && (
                    <p className="mt-2 text-xs text-red-500">
                      {fieldErrors[field]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 2. Payment Method Section */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-8 h-[1px] bg-gray-300"></span>
              <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase text-gray-500">
                02. Payment Method
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: "cod", label: "Cash On Delivery", icon: assets.cod_logo },
                { id: "card", label: "Credit Card", icon: assets.stripe_logo },
                { id: "paypal", label: "PayPal", icon: assets.razorpay_logo },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setMethod(item.id)}
                  className={`flex flex-col items-center justify-center p-4 border transition-all cursor-pointer ${
                    method === item.id
                      ? "border-[#003366] bg-[#FDFBF7]"
                      : "border-gray-100 hover:border-gray-300"
                  }`}
                >
                  <img
                    src={item.icon}
                    alt={item.id}
                    className="w-14 h-8 mb-4 opacity-80 "
                  />
                  <p
                    className={`text-[9px] font-bold tracking-widest uppercase ${
                      method === item.id ? "text-[#003366]" : "text-gray-400"
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* --- Right Side: Summary Sidebar --- */}
        <div className="lg:w-[400px]">
          <div className="bg-[#F2EDE4] p-8 sticky top-32">
            <h3
              className="text-[11px] font-bold tracking-[0.3em] uppercase mb-8"
              style={{ color: brandBlue }}
            >
              Review Order
            </h3>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mb-6 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="max-h-60 overflow-y-auto mb-6 pr-2 space-y-4">
              {cartData.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-center bg-white/50 p-2 rounded-sm"
                >
                  <img
                    src={item.image[0]}
                    alt={item.name}
                    className="w-12 h-14 object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-[#003366] truncate uppercase">
                      {item.name}
                    </p>
                    <p className="text-[9px] text-gray-400 uppercase tracking-tighter">
                      Qty: {item.quantity} | Size: {item.size}
                    </p>
                  </div>
                  <span className="text-[10px] font-medium">
                    {currency}
                    {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-gray-300">
              <div className="flex justify-between text-[11px] text-gray-500 tracking-widest">
                <span>SUBTOTAL</span>
                <span>
                  {currency}
                  {subtotal.toLocaleString()}.00
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-500 tracking-widest">
                <span>SHIPPING</span>
                <span className="italic">FREE</span>
              </div>
              <div className="flex justify-between items-end pt-4 mt-2 border-t border-[#003366]/20">
                <b
                  className="text-[11px] tracking-[0.3em] uppercase"
                  style={{ color: brandBlue }}
                >
                  Total
                </b>
                <b className="text-xl" style={{ color: brandBlue }}>
                  {currency}
                  {(subtotal - discount).toLocaleString()}.00
                </b>
              </div>
            </div>

            <button
              onClick={placeOrder}
              className="w-full mt-10 py-4 bg-[#003366] text-white text-[10px] font-bold tracking-[0.3em] hover:opacity-80 transition-all duration-500 shadow-xl shadow-[#003366]/10"
            >
              PLACE ORDER NOW
            </button>

            <button
              onClick={() => navigate("/cart")}
              className="w-full mt-3 py-3 border border-[#003366] text-[#003366] text-[9px] font-bold tracking-[0.3em] hover:bg-white transition-all"
            >
              RETURN TO CART
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
