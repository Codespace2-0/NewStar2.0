import orderModel from '../models/Order.js';
import { sendOrderConfirmation } from '../utils/mailer.js';


// Create a new order
export const createOrder = async (req, res) => {
  try {
    const { 
      userId, 
      items, 
      shippingAddress, 
      paymentMethod,
      paymentInfo,  // Add this
      totalAmount 
    } = req.body;

    if (!userId || !items || !shippingAddress || !paymentMethod) {
      return res.json({ 
        success: false, 
        message: "Missing required order information" 
      });
    }

    // Create new order
    const order = new orderModel({
      user: userId,
      products: items.map(item => ({
        product: item.productId,
        quantity: item.quantity,
        size: item.size,
        price: item.price
      })),
      shippingInfo: shippingAddress,
      paymentInfo: paymentInfo,  // Use the paymentInfo object
      totalAmount,
      orderStatus: 'Processing'
    });

    await order.save();
    await sendOrderConfirmation(order);
    
    res.json({ 
      success: true, 
      message: "Order created successfully", 
      orderId: order._id,  // Return the order ID
      order 
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.json({ 
      success: false, 
      message: error.message || 'Error creating order'
    });
  }
};

// Get user orders
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.json({ success: false, message: "User ID is required" });
    }

    const orders = await orderModel.find({ user: userId })
      .populate({
        path: 'products.product',
        select: 'name image'
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    console.error('Get user orders error:', error);
    res.json({ success: false, message: error.message });
  }
};

// Get order details
export const getOrderDetails = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!orderId) {
      return res.json({ success: false, message: "Order ID is required" });
    }

    const order = await orderModel.findById(orderId)
      .populate({
        path: 'products.product',
        select: 'name image price'
      });

    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, order });
  } catch (error) {
    console.error('Get order details error:', error);
    res.json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    // Optional: Add admin authentication middleware before this route
    const orders = await orderModel.find()
      .populate({
        path: 'user',
        select: 'name email phone'
      })
      .populate({
        path: 'products.product',
        select: 'name image price'
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.json({ success: false, message: error.message });
  }
};

export const getOrderbyId= async (req, res) => {
  try {

    // Optional: Add admin authentication middleware before this route
    const orders = await orderModel.find({user:req.params.id})
      .populate({
        path: 'user',
        select: 'name email phone'
      })
      .populate({
        path: 'products.product',
        select: 'name image price'
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.json({ success: false, message: error.message });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    const { status } = req.body;

    if (!orderId || !status) {
      return res.json({ success: false, message: "Order ID and status are required" });
    }

    const order = await orderModel.findByIdAndUpdate(
      orderId,
      { orderStatus: status },
      { new: true }
    );

    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, message: "Order status updated successfully", order });
  } catch (error) {
    console.error('Update order status error:', error);
    res.json({ success: false, message: error.message });
  }
};


export const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.json({ success: false, message: "Order ID is required" });
    }

    const order = await orderModel.findByIdAndDelete(orderId);

    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, message: "Order deleted successfully" });
  } catch (error) {
    console.error('Delete order error:', error);
    res.json({ success: false, message: error.message });
  }
};
