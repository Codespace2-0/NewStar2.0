import { useState, useEffect } from 'react';
import axios from 'axios';
import { backendUrl, currency } from '../App';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchAllOrders = async () => {
    // if (!token) {
    //   setLoading(false);
    //   return null;
    // }

    console.log("HERE");
    
    try {
      setLoading(true);
      const response = await axios.post(
        backendUrl + '/api/orders/list', 
        {}, 
        // { headers: { token } }
      );
      
      if (response.data.success) {
        setOrders(response.data.orders.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const statusHandler = async (event, orderId, userId) => {
    try {
      const response = await axios.post(
        backendUrl + '/api/orders/status', 
        { orderId, status: event.target.value, userId: userId }, 
        // { headers: { token } }
      );
      
      if (response.data.success) {
        toast.success(`Order status updated to ${event.target.value}`);
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  const deleteHandler = async (orderId) => {
    if (window.confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
      try {
        setIsDeleting(true);
        const response = await axios.post(
          backendUrl + '/api/orders/delete',
          { orderId },
          // { headers: { token } }
        );
        
        if (response.data.success) {
          toast.success('Order deleted successfully');
          await fetchAllOrders();
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error(error.response?.data?.message || 'Failed to delete order');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const filterOrders = (orders) => {
    if (filter === 'all') return orders;
    return orders.filter(order => order.orderStatus === filter);
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const handleDownload = () => {
    const doc = new jsPDF();

    // Add image at the top-right corner
    const xPosition = doc.internal.pageSize.width - 50; // X position (Right-aligned)
    const yPosition = 10; // Y position (Top of the page)
    const imageWidth = 40; // Image width
    const imageHeight = 20; // Image height

    doc.addImage(assets.logo, 'PNG', xPosition, yPosition, imageWidth, imageHeight);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Order Summary Report", 14, 20);
  
    let y = 30;
  
    orders.forEach((order, index) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
  
      // Header Section
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text(`Order #${index + 1}`, 14, y);
      y += 8;
  
      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
  
      doc.text(`Order ID: ${order._id}`, 14, y);
      doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 110, y);
      y += 6;
  
      doc.text(`Customer: ${order.shippingInfo.name}`, 14, y);
      doc.text(`Status: ${order.orderStatus}`, 110, y);
      y += 6;
  
      doc.text(`Email: ${order.shippingInfo.email}`, 14, y);
      doc.text(`Total: LKR ${order.totalAmount.toFixed(2)}`, 110, y);
      y += 6;

      doc.text(`Time: ${new Date(order.createdAt).toLocaleTimeString()}`, 14, y);
      y+=10

      // Product Table
      autoTable(doc, {
        startY: y,
        head: [["Product", "Qty", "Size", "Price","Product Total"]],
        body: order.products.map((p) => [
          p.product?.name || "Product",
          p.quantity,
          p.size || "-",
          `LKR ${p.price.toFixed(2)}`,
          `LKR ${(p.price*p.quantity).toFixed(2)}`,
        ]),
        theme: "striped",
        styles: { fontSize: 10 },
        headStyles: { fillColor: [41, 128, 185] }
      });
  
      y = doc.lastAutoTable.finalY + 10;
  
      // Divider
      doc.setDrawColor(200);
      doc.line(14, y, 195, y);
      y += 10;
    });
  
    doc.save("order-report.pdf");
  };
  
  

  const filteredOrders = filterOrders(orders);

  if (loading) {
    return <div className="text-center py-10">Loading orders...</div>;
  }

  // if (!token) {
  //   return <div className="text-center py-10">Please login to access admin panel</div>;
  // }

  if (!orders || orders.length === 0) {
    return <div className="text-center py-10">No orders found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-2">
      <h2 className="text-2xl font-bold mb-4">Order List</h2>
      <button
        onClick={handleDownload}
        className="px-4 py-2 bg-blue-600 text-white rounded mb-4"
      >
        Download as PDF
      </button>
      </div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold">Order Management</h3>
        <div className="flex items-center gap-3">
          <span>Filter by status:</span>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="all">All Orders</option>
            <option value="Order Placed">Order Placed</option>
            <option value="Packing">Packing</option>
            <option value="Shipped">Shipped</option>
            <option value="Out for delivery">Out for delivery</option>
            <option value="Delivered">Delivered</option>
          </select>
          <button 
            onClick={fetchAllOrders}
            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.map((order, index) => (
          <div 
            className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700 rounded-lg" 
            key={order._id || index}
          >
            <img className="w-12" src={assets.parcel_icon} alt="Parcel" />
            
            <div>
              <div>
                {order.products.map((item, idx) => (
                  <p className="py-0.5" key={idx}>
                    {item.product.name} x {item.quantity}
                    {item.size && <span> {item.size} </span>}
                    {/* {idx !== order.items._id - 1 && ","} */}
                  </p>
                ))}
              </div>
              <p className="mt-3 mb-2 font-medium">
                {order.shippingInfo.name + " " + order.shippingInfo.address}
              </p>
              <div>
                {/* <p>{order.shippingInfo.street + ","}</p> */}
                <p>
                  {order.shippingInfo.city + ", " + 
                   order.shippingInfo.state + ", " + 
                   order.shippingInfo.country + ", " + 
                   order.shippingInfo.postalCode}
                </p>
              </div>
              {/* <p>{order.address.phone}</p> */}
              <p className="mt-2 text-xs text-gray-500">Order ID: {order._id}</p>
            </div>
            
            <div>
              {/* <p className="text-sm sm:text-[15px]">Items: {order.items.length}</p> */}
              <p className="mt-3">Method: {order.paymentMethod}</p>
              <p>Payment: {order.paymentInfo.status === "pending" ? 'Done' : 'Pending'}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            
            <p className="text-sm sm:text-[15px] font-semibold">{currency}{order.paymentInfo.amount}</p>
            
            <div>
              <select 
                onChange={(event) => statusHandler(event, order._id, order.user._id)} 
                value={order.status} 
                className="p-2 font-semibold border rounded w-full"
              >
                <option value="Processing">Processing</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
              
              <div className={`mt-3 p-2 text-center rounded text-white ${
                order.orderStatus === 'Processing' ? 'bg-blue-500' :
                order.orderStatus === 'Packing' ? 'bg-yellow-500' :
                order.orderStatus === 'Shipped' ? 'bg-purple-500' :
                order.orderStatus === 'Out for delivery' ? 'bg-orange-500' :
                order.orderStatus === 'Delivered' ? 'bg-green-500' : 'bg-gray-500'
              }`}>
                {order.orderStatus}
              </div>
              
              <button 
                onClick={() => deleteHandler(order._id)}
                disabled={isDeleting}
                className="mt-3 p-2 bg-red-500 hover:bg-red-600 text-white rounded w-full transition disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Delete Order'}
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredOrders.length === 0 && (
        <div className="text-center py-10">
          No orders matching the selected filter
        </div>
      )}
    </div>
  );
};

export default Orders;