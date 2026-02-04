import express from "express";
import { 
  addReview,
  getReviewforProduct 
} from "../controllers/ProductReviewController.js";
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/add",authMiddleware,addReview);
router.get("/:productId",getReviewforProduct);

export default router;
