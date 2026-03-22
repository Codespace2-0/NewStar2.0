import { useState, useEffect } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
import { RefreshCcw, FileText, Trash2, Package } from "lucide-react";
import { addPdfLogo } from "../utils/pdf";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [isDeleting, setIsDeleting] = useState(false);

  const brandBlue = "#003366";
  const brandCream = "#F2EDE4";

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.post(backendUrl + "/api/orders/list", {});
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

  const statusHandler = async (event, orderId, userId) => {
    try {
      const response = await axios.post(backendUrl + "/api/orders/status", {
        orderId,
        status: event.target.value,
        userId: userId,
      });
      if (response.data.success) {
        toast.success(`Order status updated to ${event.target.value}`);
        await fetchAllOrders();
      }
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const deleteHandler = async (orderId) => {
    if (
      window.confirm(
        "Are you sure you want to remove this order from the system?",
      )
    ) {
      try {
        setIsDeleting(true);
        const response = await axios.post(backendUrl + "/api/orders/delete", {
          orderId,
        });
        if (response.data.success) {
          toast.success("Order deleted successfully");
          await fetchAllOrders();
        }
      } catch (error) {
        toast.error("Failed to delete order");
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleDownload = () => {
    const doc = new jsPDF();
    addPdfLogo(doc, 10);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(0, 51, 102); // Midnight Blue
    doc.text("Order Summary Report", 14, 25);

    let y = 40;
    orders.forEach((order, index) => {
      if (y > 250) {
        doc.addPage();
        y = 25;
      }
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.text(`ORDER REF: ${order._id.substring(0, 8).toUpperCase()}`, 14, y);
      doc.setFontSize(10);
      doc.text(
        `Customer: ${order.shippingInfo.name} | Status: ${order.orderStatus}`,
        14,
        y + 6,
      );

      autoTable(doc, {
        startY: y + 10,
        head: [["Item", "Size", "Qty", "Price", "Subtotal"]],
        body: order.products.map((p) => [
          p.product?.name || "Product",
          p.size || "N/A",
          p.quantity,
          `LKR ${p.price.toLocaleString()}`,
          `LKR ${(p.price * p.quantity).toLocaleString()}`,
        ]),
        headStyles: { fillColor: [0, 51, 102] },
        styles: { fontSize: 9 },
      });
      y = doc.lastAutoTable.finalY + 15;
    });
    doc.save("NewStar_Orders.pdf");
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const filteredOrders =
    filter === "all" ? orders : orders.filter((o) => o.orderStatus === filter);

  if (loading)
    return (
      <div className="text-center py-20 font-bold text-[#003366] tracking-widest uppercase">
        Initializing Registry...
      </div>
    );

  return (
    <div className="w-full">
      {/* --- Page Header --- */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Order Management
          </h2>
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">
            Real-time fulfillment tracking
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchAllOrders}
            className="p-2.5 bg-white border border-gray-200 rounded-sm hover:bg-gray-50 transition-all"
          >
            <RefreshCcw size={18} className="text-gray-600" />
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-2.5 text-white text-[10px] font-bold tracking-[0.15em] uppercase hover:bg-black transition-all shadow-lg shadow-[#003366]/20"
            style={{ backgroundColor: brandBlue }}
          >
            <FileText size={14} />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* --- Filter Bar --- */}
      <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-100">
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          Status Filter:
        </span>
        <div className="flex gap-2">
          {["all", "Processing", "Packing", "Shipped", "Delivered"].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-all border ${
                  filter === status
                    ? "bg-[#003366] text-white border-[#003366]"
                    : "bg-white text-gray-500 border-gray-200 hover:border-gray-400"
                }`}
              >
                {status}
              </button>
            ),
          )}
        </div>
      </div>

      {/* --- Orders List --- */}
      <div className="space-y-6">
        {filteredOrders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-gray-100 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_2fr_1.2fr_1.2fr] gap-6 p-6 lg:p-8">
              {/* Icon & ID */}
              <div className="flex flex-col items-center justify-center bg-[#FDFBF7] border-r border-gray-50 p-4">
                <Package
                  size={40}
                  strokeWidth={1}
                  className="text-[#003366] mb-2"
                />
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">
                  REF: {order._id.substring(0, 8)}
                </p>
              </div>

              {/* Items & Shipping */}
              <div className="text-gray-900">
                <div className="mb-4">
                  {order.products.map((item, idx) => (
                    <p
                      key={idx}
                      className="text-sm font-bold py-0.5 uppercase tracking-tight"
                    >
                      {item.product?.name}{" "}
                      <span className="text-gray-400 text-xs">
                        x{item.quantity}
                      </span>
                      {item.size && (
                        <span className="ml-2 px-2 py-0.5 bg-gray-100 text-[9px]">
                          {item.size}
                        </span>
                      )}
                    </p>
                  ))}
                </div>
                <div className="text-[11px] leading-relaxed">
                  <p className="font-bold text-[#003366] uppercase mb-1">
                    {order.shippingInfo.name}
                  </p>
                  <p className="text-gray-600">
                    {order.shippingInfo.address}, {order.shippingInfo.city}
                  </p>
                  <p className="text-gray-600 uppercase tracking-widest">
                    {order.shippingInfo.state}, {order.shippingInfo.postalCode}
                  </p>
                </div>
              </div>

              {/* Logistics Details */}
              <div className="text-[11px] space-y-2 border-l border-gray-50 pl-6">
                <p className="text-gray-400 uppercase font-bold tracking-widest">
                  Transaction
                </p>
                <p className="font-bold">
                  Method:{" "}
                  <span className="text-gray-600">{order.paymentMethod}</span>
                </p>
                <p className="font-bold">
                  Status:{" "}
                  <span
                    className={
                      order.paymentInfo.status === "pending"
                        ? "text-orange-500"
                        : "text-green-600"
                    }
                  >
                    {order.paymentInfo.status.toUpperCase()}
                  </span>
                </p>
                <p className="font-bold text-gray-900 mt-4">
                  TOTAL: {currency}
                  {order.paymentInfo.amount.toLocaleString()}
                </p>
              </div>

              {/* Actions & Status Selection */}
              <div className="flex flex-col gap-3 justify-center pl-6 border-l border-gray-50">
                <select
                  onChange={(e) => statusHandler(e, order._id, order.user?._id)}
                  value={order.orderStatus}
                  className="w-full p-2.5 text-[10px] font-bold uppercase tracking-widest border border-gray-200 outline-none focus:border-[#003366] cursor-pointer"
                >
                  <option value="Processing">Processing</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>

                <div
                  className="py-2 text-center text-[9px] font-bold uppercase tracking-[0.2em]"
                  style={{ backgroundColor: brandCream, color: brandBlue }}
                >
                  Current: {order.orderStatus}
                </div>

                <button
                  onClick={() => deleteHandler(order._id)}
                  disabled={isDeleting}
                  className="flex items-center justify-center gap-2 p-2.5 text-red-500 hover:bg-red-50 text-[10px] font-bold uppercase tracking-widest transition-colors"
                >
                  <Trash2 size={14} />
                  Void Order
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
