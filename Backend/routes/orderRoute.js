import express from 'express';
import { createPaymentIntent, handleWebhook } from '../controllers/stripeController.js';
import { createOrder, getUserOrders, getOrderDetails, getAllOrders, updateOrder, deleteOrder,getOrderbyId } from '../controllers/orderController.js';

const router = express.Router();

// Payment routes
router.post('/payment/create-payment-intent', createPaymentIntent);
router.post('/payment/webhook', express.raw({ type: 'application/json' }), handleWebhook);

// Order routes
router.post('/create', createOrder);
router.post('/list', getAllOrders);
router.get('/list/:id', getOrderbyId);
router.post('/status', updateOrder);
router.post('/get-user-orders', getUserOrders);
router.get('/details/:orderId', getOrderDetails);
router.post('/delete', deleteOrder);

export default router;