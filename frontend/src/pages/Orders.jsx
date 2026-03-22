import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import Title from "../components/Title";
import NewsletterBox from "../components/NewsletterBox";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [isDeleting, setIsDeleting] = useState(false);

  const brandBlue = "#003366";
  const maisonetteCream = "#F2EDE4";

  const fetchMyOrders = async () => {
    const user = localStorage.getItem("userId");
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:5000/api/orders/list/${user}`,
      );
      if (response.data.success) {
        setOrders(response.data.orders.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const deleteHandler = async (orderId) => {
    if (
      window.confirm(
        "Are you sure you want to delete this order? This action cannot be undone.",
      )
    ) {
      try {
        setIsDeleting(true);
        // Ensure backendUrl is defined or use the local string
        const response = await axios.post(
          `http://localhost:5000/api/orders/delete`,
          { orderId },
        );

        if (response.data.success) {
          toast.success("Order deleted successfully");
          await fetchMyOrders();
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to delete order");
      } finally {
        setIsDeleting(false);
      }
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const filteredOrders =
    filter === "all" ? orders : orders.filter((o) => o.orderStatus === filter);

  const formatPaymentMethod = (methodId) => {
    if (!methodId) return "Unknown";
    const prefix = methodId.split("_")[0];
    const methods = {
      cod: "Cash On Delivery",
      card: "Credit Card",
      paypal: "PayPal",
    };
    return methods[prefix] || prefix.toUpperCase();
  };

  const capitalize = (str) =>
    str?.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) || "";

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div
          className="animate-spin rounded-full h-8 w-8 border-b-2"
          style={{ borderColor: brandBlue }}
        ></div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] pt-10 bg-white">
      {/* Header Section */}
      <div className="text-3xl text-center py-12">
        <Title text1={"MY"} text2={"ORDERS"} />
        <p
          className="text-sm font-serif italic mt-2"
          style={{ color: brandBlue }}
        >
          Review your recent purchases and tracking status
        </p>
      </div>

      {/* Filter & Refresh Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10 pb-4 border-b border-gray-100 gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-widest text-gray-500">
            Filter Status:
          </span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="p-2 bg-transparent border border-gray-200 rounded text-sm outline-none focus:border-gray-400 transition"
          >
            <option value="all">All Orders</option>
            <option value="Processing">Processing</option>
            <option value="Packing">Packing</option>
            <option value="Shipped">Shipped</option>
            <option value="Out for delivery">Out for delivery</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
        <button
          onClick={fetchMyOrders}
          className="px-6 py-2 text-xs uppercase tracking-widest border border-gray-200 hover:bg-gray-50 transition"
        >
          Refresh List
        </button>
      </div>

      {/* Orders List */}
      <div className="space-y-10 mb-20">
        {filteredOrders.map((order, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            key={order._id || index}
            className="relative border border-gray-100 rounded-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
          >
            {/* Order Header / Top Bar */}
            <div className="bg-[#FDFBF7] p-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-tighter text-gray-400">
                  Order ID
                </p>
                <p className="text-xs font-medium">{order._id}</p>
              </div>
              <div className="flex gap-6">
                <div>
                  <p className="text-[10px] uppercase tracking-tighter text-gray-400">
                    Date Placed
                  </p>
                  <p className="text-xs font-medium">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-tighter text-gray-400">
                    Status
                  </p>
                  <p className="text-xs font-bold" style={{ color: brandBlue }}>
                    {order.orderStatus.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 md:p-8">
              {/* Product Column */}
              <div className="space-y-4">
                <h4
                  className="text-xs font-bold tracking-widest uppercase mb-4"
                  style={{ color: brandBlue }}
                >
                  Product Details
                </h4>
                {order.products.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 py-2 border-b border-gray-50 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">
                        {capitalize(item.product.name)}
                      </p>
                      <p className="text-xs text-gray-500">
                        Qty: {item.quantity}{" "}
                        {item.size && `| Size: ${item.size}`}
                      </p>
                    </div>
                    <p className="text-sm font-medium">
                      LKR {item.price * item.quantity}
                    </p>
                  </div>
                ))}
                <div className="pt-2 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase">
                    Total Billed
                  </span>
                  <span
                    className="text-lg font-semibold"
                    style={{ color: brandBlue }}
                  >
                    LKR {order.totalAmount}.00
                  </span>
                </div>
              </div>

              {/* Shipping Column */}
              <div className="bg-[#F2EDE4]/30 p-5 rounded-sm">
                <h4
                  className="text-xs font-bold tracking-widest uppercase mb-4"
                  style={{ color: brandBlue }}
                >
                  Shipping To
                </h4>
                <div className="text-sm text-gray-600 space-y-1 leading-relaxed">
                  <p className="font-bold text-gray-800">
                    {capitalize(order.shippingInfo.name)}
                  </p>
                  <p>{capitalize(order.shippingInfo.address)}</p>
                  <p>
                    {capitalize(order.shippingInfo.city)},{" "}
                    {capitalize(order.shippingInfo.state)}
                  </p>
                  <p>
                    {capitalize(order.shippingInfo.country)} -{" "}
                    {order.shippingInfo.postalCode}
                  </p>
                  <div className="pt-4 border-t border-gray-200 mt-4">
                    <p className="text-[10px] uppercase text-gray-400">
                      Contact
                    </p>
                    <p className="text-xs">{order.user.email}</p>
                    <p className="text-xs">{order.user.phone}</p>
                  </div>
                </div>
              </div>

              {/* Info & Actions Column */}
              <div className="flex flex-col justify-between">
                <div>
                  <h4
                    className="text-xs font-bold tracking-widest uppercase mb-4"
                    style={{ color: brandBlue }}
                  >
                    Payment Information
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between border-b border-gray-50 py-1">
                      <span className="text-gray-500">Method</span>
                      <span className="font-medium">
                        {formatPaymentMethod(order.paymentInfo.id)}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-gray-50 py-1">
                      <span className="text-gray-500">Payment Status</span>
                      <span
                        className={`font-medium ${
                          order.paymentInfo.status === "pending"
                            ? "text-orange-500"
                            : "text-green-600"
                        }`}
                      >
                        {order.paymentInfo.status === "pending"
                          ? "Pending"
                          : "Completed"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => deleteHandler(order._id)}
                    disabled={isDeleting}
                    className="w-full py-3 text-xs uppercase tracking-[0.2em] bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white transition-all duration-300 disabled:opacity-50"
                  >
                    {isDeleting ? "Processing..." : "Cancel Order"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="text-center py-24 border border-dashed border-gray-200 rounded-sm">
            <p className="text-gray-400 font-serif italic">
              No orders found matching your criteria.
            </p>
          </div>
        )}
      </div>

      <NewsletterBox />
    </div>
  );
};

export default Orders;
