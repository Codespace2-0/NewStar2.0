import express from "express";
import { addToCart, clearCart, getCart, removeFromCart, updateCartItem } from "../controllers/cartController.js";

const router = express.Router();

router.post("/addToCart", addToCart);
router.post("/getCart", getCart);
router.post("/updateCartItem", updateCartItem);
router.post("/removeFromCart", removeFromCart);
router.post("/clearCart", clearCart);


export default router;
