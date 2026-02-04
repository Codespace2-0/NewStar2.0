import cartModel from "../models/Cart.js";

// Add product to cart
const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity = 1, size } = req.body;

    if (!userId || !productId) {
      return res.json({ 
        success: false, 
        message: "User ID and Product ID are required" 
      });
    }

    // Check if user already has a cart
    let cart = await cartModel.findOne({ user: userId });

    if (cart) {
      // Check if product with same size already exists in cart
      const existingProductIndex = cart.products.findIndex(
        item => item.product.toString() === productId && item.size === size
      );

      if (existingProductIndex >= 0) {
        // Product with same size exists, increase quantity
        cart.products[existingProductIndex].quantity += Number(quantity);
      } else {
        // Product with this size doesn't exist, add it
        cart.products.push({ 
          product: productId, 
          quantity: Number(quantity),
          size
        });
      }

      await cart.save();
      res.json({ success: true, message: "Product added to cart", cart });
    } else {
      // Create new cart for user
      cart = new cartModel({
        user: userId,
        products: [{ 
          product: productId, 
          quantity: Number(quantity),
          size
        }]
      });

      await cart.save();
      res.json({ success: true, message: "New cart created with product", cart });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Update product quantity in cart
const updateCartItem = async (req, res) => {
  try {
    const { userId, productId, quantity, size } = req.body;

    if (!userId || !productId || quantity === undefined) {
      return res.json({ 
        success: false, 
        message: "User ID, Product ID, and quantity are required" 
      });
    }

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.json({ success: false, message: "Cart not found" });
    }

    const productIndex = cart.products.findIndex(
      item => item.product.toString() === productId && item.size === size
    );

    if (productIndex === -1) {
      return res.json({ success: false, message: "Product not found in cart" });
    }

    if (Number(quantity) <= 0) {
      // Remove product if quantity is 0 or less
      cart.products.splice(productIndex, 1);
    } else {
      // Update quantity
      cart.products[productIndex].quantity = Number(quantity);
    }

    await cart.save();
    res.json({ success: true, message: "Cart updated", cart });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Remove product from cart
const removeFromCart = async (req, res) => {
  try {
    const { userId, productId, size } = req.body;

    if (!userId || !productId) {
      return res.json({ 
        success: false, 
        message: "User ID and Product ID are required" 
      });
    }

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.json({ success: false, message: "Cart not found" });
    }

    const productIndex = cart.products.findIndex(
      item => item.product.toString() === productId && (!size || item.size === size)
    );

    if (productIndex === -1) {
      return res.json({ success: false, message: "Product not found in cart" });
    }

    // Remove product from cart
    cart.products.splice(productIndex, 1);
    await cart.save();

    res.json({ success: true, message: "Product removed from cart", cart });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Get user's cart
const getCart = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.json({ success: false, message: "User ID is required" });
    }

    const cart = await cartModel.findOne({ user: userId }).populate({
      path: 'products.product',
      select: 'name price image'
    });

    if (!cart) {
      return res.json({ success: true, cart: { user: userId, products: [] } });
    }

    res.json({ success: true, cart });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.json({ success: false, message: "User ID is required" });
    }

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.json({ success: false, message: "Cart not found" });
    }

    cart.products = [];
    await cart.save();

    res.json({ success: true, message: "Cart cleared", cart });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addToCart, updateCartItem, removeFromCart, getCart, clearCart };