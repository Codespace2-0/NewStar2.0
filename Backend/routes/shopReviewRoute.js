import express from "express";
import { 
  addReview, 
  getAllReviews, 
  getReview, 
  updateReview, 
  deleteReview 
} from "../controllers/shopReviewController.js";
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/add",authMiddleware,addReview);
router.get("/", getAllReviews);
router.get("/:id", getReview);
router.put("/:id", updateReview);
router.delete("/:id", deleteReview);

export default router;
