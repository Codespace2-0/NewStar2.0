import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';

const Orders = () => {

    const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchMyOrders = async () => {
    
    const user=localStorage.getItem("userId");
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/orders/list/${user}`);
      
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
          await fetchMyOrders();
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
    fetchMyOrders();
  }, []);

  const filteredOrders = filterOrders(orders);

  const formatPaymentMethod = (methodId) => {
    if (!methodId) return 'Unknown';
  
    const prefix = methodId.split('_')[0]; // get the part before underscore
  
    switch (prefix) {
      case 'cod':
        return 'Cash On Delivery';
      case 'card':
        return 'Credit Card';
      case 'paypal':
        return 'PayPal';
      // Add more as needed
      default:
        return prefix.toUpperCase(); // fallback to just show prefix
    }
  };

  const capitalizeSentence = (sentence) =>{
    return sentence
      .toLowerCase()
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  const capitalizeAddress = (sentence) =>{
    return sentence
      .toLowerCase()
      .split(",")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(",");
  }

  if (loading) {
    return <div className="text-center py-10">Loading orders...</div>;
  }

  // if (!token) {
  //   return <div className="text-center py-10">Please login to access admin panel</div>;
  // }

  //if (!orders || orders.length === 0) {
    //return <div className="text-center py-10 my-20">No orders found</div>;
  //}

  return (
    <div className="container mx-auto px-4 py-8 my-20 ">
      <div className="flex justify-between items-center mb-6 ">
        <h3 className="text-2xl font-semibold dark:text-gray-200">My Orders</h3>
        <div className="flex items-center gap-3">
          <span>Search by :</span>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="all">Newest First</option>
            <option value="Order Placed">Oldest First</option>
            <option value="Order Placed">Processing</option>
            <option value="Packing">Packing</option>
            <option value="Shipped">Shipped</option>
            <option value="Out for delivery">Out for delivery</option>
            <option value="Delivered">Delivered</option>
          </select>
          <button 
            onClick={fetchMyOrders}
            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="space-y-4 ">
        {filteredOrders.map((order, index) => (
          <div 
            className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[2.5fr_2fr_2fr] gap-12 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700 rounded-lg bg-white" 
            key={order._id || index}
          > 
            <div>
              <p className="mt-3 mb-4 font-bold text-lg text-gray-800">Product Details</p>

                <div className="space-y-2">
                  {order.products.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg bg-gray-50 shadow-sm gap-2"
                  >
                  <p className="font-semibold text-gray-700 w-full sm:w-1/3">
                    {capitalizeSentence(item.product.name)}
                  
                  </p>
                  <p className="text-sm text-gray-600 w-full sm:w-1/3">
                    Quantity: <span className="font-medium">{item.quantity}</span>
                  </p>
                  {item.size && (
                  <p className="text-sm text-gray-600 w-full sm:w-1/3">
                    Size: <span className="font-medium">{item.size}</span>
                  </p>
                  )}
                  <p className="text-sm text-gray-600 w-full sm:w-1/3">
                    Item Total: <span className="font-medium">LKR {item.price*item.quantity}.00</span>
                  </p>
                  </div>
                ))}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg bg-gray-50 shadow-sm gap-2">
                    <p className="font-semibold text-gray-700 w-full sm:w-auto">
                    Total Billed Amount:
                    </p>
                    <span className="font-medium text-gray-800 mr-6">
                    LKR {order.totalAmount}.00
                    </span>
                  </div>
                </div>

              
            </div>

            {/*Second Column */}
            <div>
              <p className="mt-3 mb-4 font-bold text-lg text-gray-800">Shipping Details</p>


              <div className="mt-3  font-bold">Shipping Address :</div> 
              <p> 
                <span className='font-medium ml-3 mr-3'>Name :</span>{capitalizeSentence(order.shippingInfo.name )}<br/>
                <span className='font-medium ml-3 mr-3'>Address :</span>{capitalizeAddress(order.shippingInfo.address )}<br/>
                <span className='font-medium ml-3 mr-3'>City :</span>{capitalizeSentence(order.shippingInfo.city )}<br/>
                <span className='font-medium ml-3 mr-3'>Province :</span>{capitalizeSentence(order.shippingInfo.state )}<br/>
                <span className='font-medium ml-3 mr-3'>Country :</span>{capitalizeSentence(order.shippingInfo.country )}<br/>
                <span className='font-medium ml-3 mr-3'>Postal Code :</span>{capitalizeSentence(order.shippingInfo.postalCode )}<br/>
              </p>

              <div className="mt-3  font-bold">User Contact Details: </div>
              <p>
              <span className='font-medium ml-3 mr-3'>Phone No. :</span>{capitalizeSentence(order.user.phone )}<br/>
              <span className='font-medium ml-3 mr-3'>Email :</span>{capitalizeSentence(order.user.email )}<br/>
              </p> 
            </div>
            
            {/* 3rd Coloumn */}
            <div>

              <p className="mt-3 mb-4 font-bold text-lg text-gray-800">Order Details</p>
              
              <div className="mt-3  font-bold">Order Id: </div>
              <p>
                <span className='font-medium ml-3 mr-3'></span>{capitalizeSentence(order._id )}<br/>
              </p>

              <div className="mt-3  font-bold">Payment Details: </div>
              <p>
                <span className='font-medium ml-3 mr-3'>Payment Method :</span>{formatPaymentMethod(order.paymentInfo.id)}<br/>
                <span className='font-medium ml-3 mr-3'>Payment Status :</span>{order.paymentInfo.status === "pending" ? 'Done' : 'Pending'}<br/>
                <span className='font-medium ml-3 mr-3'>Payment Date :</span>{new Date(order.createdAt).toLocaleDateString()}<br/>
              </p>

              <div className="mt-3  font-bold">Order Status: </div>
              <p>
                <span className={`font-medium ml-3 mr-3 text-red ${
                order.orderStatus === 'Processing' ? 'text-blue-500' :
                order.orderStatus === 'Packing' ? 'text-yellow-500' :
                order.orderStatus === 'Shipped' ? 'text-purple-500' :
                order.orderStatus === 'Out for delivery' ? 'text-orange-500' :
                order.orderStatus === 'Delivered' ? 'text-green-500' : 'bg-gray-500'
              }`}>
                {(order.orderStatus).toUpperCase()}
                </span>
              </p>

              <p>
              {/* <span className='font-bold '>Order Action :
              <button 
                onClick={() => deleteHandler(order._id)}
                disabled={isDeleting}
                className="mt-3 p-1 ml-4 bg-red-500 hover:bg-red-600 text-white rounded w-1/3 transition disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Delete Order'}
              </button>
              </span> */}
              
              </p>
            </div>
            
          </div>
        ))}
      </div>
      
      {filteredOrders.length === 0 && (
        <div className="text-center py-10">
          No orders Found
        </div>
      )}
    </div>
  );
}

export default Orders
