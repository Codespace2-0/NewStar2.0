import orderModel from "../models/Order.js";
import productModel from "../models/Product.js"; // Import the Product model
import sendLowStockAlert from "../utils/mailer.js"; // Import the email utility

const LOW_STOCK_THRESHOLD = Number(process.env.LOW_STOCK_THRESHOLD || 10);
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9+\-\s()]{7,20}$/;

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const {
      userId,
      items,
      shippingAddress,
      paymentMethod,
      paymentInfo,
      totalAmount,
    } = req.body;

    if (!userId || !items || !shippingAddress || !paymentMethod) {
      return res.json({
        success: false,
        message: "Missing required order information",
      });
    }

    if (!Array.isArray(items) || !items.length) {
      return res.json({
        success: false,
        message: "Your order must include at least one item",
      });
    }

    const requiredShippingFields = [
      "name",
      "email",
      "address",
      "city",
      "state",
      "postalCode",
      "country",
      "phone",
    ];

    for (const field of requiredShippingFields) {
      if (!shippingAddress[field] || !String(shippingAddress[field]).trim()) {
        return res.json({
          success: false,
          message: `Shipping ${field} is required`,
        });
      }
    }

    if (!emailRegex.test(String(shippingAddress.email).trim())) {
      return res.json({
        success: false,
        message: "Please provide a valid shipping email address",
      });
    }

    if (!phoneRegex.test(String(shippingAddress.phone).trim())) {
      return res.json({
        success: false,
        message: "Please provide a valid shipping phone number",
      });
    }

    if (!totalAmount || Number(totalAmount) <= 0) {
      return res.json({
        success: false,
        message: "Order total must be greater than zero",
      });
    }

    // --- NEW: STOCK VALIDATION ---
    // Check if all items are in stock before processing payment/order
    for (const item of items) {
      const product = await productModel.findById(item.productId);
      if (!product) {
        return res.json({
          success: false,
          message: `Product not found: ${item.productId}`,
        });
      }
      if (product.stock < item.quantity) {
        return res.json({
          success: false,
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}`,
        });
      }
    }

    // Create new order
    const order = new orderModel({
      user: userId,
      products: items.map((item) => ({
        product: item.productId,
        quantity: item.quantity,
        size: item.size,
        price: item.price,
      })),
      shippingInfo: shippingAddress,
      paymentInfo: paymentInfo,
      totalAmount,
      orderStatus: "Processing",
    });

    await order.save();

    // --- NEW: REDUCE STOCK ---
    // Update stock counts for each product in the order
    for (const item of items) {
      const updatedProduct = await productModel.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } },
        { new: true },
      );

      if (!updatedProduct) {
        console.warn(`Stock update skipped. Product not found: ${item.productId}`);
        continue;
      }

      console.log(
        `Stock updated for ${updatedProduct.name}: ${updatedProduct.stock} remaining`,
      );

      if (updatedProduct.stock <= LOW_STOCK_THRESHOLD) {
        console.log(
          `Low stock threshold reached for ${updatedProduct.name}. Sending alert email.`,
        );
        await sendLowStockAlert(updatedProduct.name, updatedProduct.stock);
      } else {
        console.log(
          `Low stock email skipped for ${updatedProduct.name}. Threshold is ${LOW_STOCK_THRESHOLD}.`,
        );
      }
    }

    res.json({
      success: true,
      message: "Order created and stock updated successfully",
      orderId: order._id,
      order,
    });
  } catch (error) {
    console.error("Order creation error:", error);
    res.json({
      success: false,
      message: error.message || "Error creating order",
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

    const orders = await orderModel
      .find({ user: userId })
      .populate({
        path: "products.product",
        select: "name image",
      })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, orders });
  } catch (error) {
    console.error("Get user orders error:", error);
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

    const order = await orderModel.findById(orderId).populate({
      path: "products.product",
      select: "name image price",
    }).lean();

    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, order });
  } catch (error) {
    console.error("Get order details error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    // Optional: Add admin authentication middleware before this route
    const orders = await orderModel
      .find()
      .populate({
        path: "user",
        select: "name email phone",
      })
      .populate({
        path: "products.product",
        select: "name image price",
      })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, orders });
  } catch (error) {
    console.error("Get all orders error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const getOrderbyId = async (req, res) => {
  try {
    // Optional: Add admin authentication middleware before this route
    const orders = await orderModel
      .find({ user: req.params.id })
      .populate({
        path: "user",
        select: "name email phone",
      })
      .populate({
        path: "products.product",
        select: "name image price",
      })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, orders });
  } catch (error) {
    console.error("Get user order list error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    const { status } = req.body;

    if (!orderId || !status) {
      return res.json({
        success: false,
        message: "Order ID and status are required",
      });
    }

    const order = await orderModel.findByIdAndUpdate(
      orderId,
      { orderStatus: status },
      { new: true },
    );

    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    res.json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("Update order status error:", error);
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
    console.error("Delete order error:", error);
    res.json({ success: false, message: error.message });
  }
};
