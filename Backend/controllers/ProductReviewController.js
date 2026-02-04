import ProductReview from "../models/ProductReview.js";

// Add a new review 
export const addReview = async (req, res) => {
  try {
    const { comment, rating,productId  } = req.body;

    if (!comment || !rating ||!productId) {
      return res.status(400).json({ message: "Comment and rating and Product Id required ." });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5." });
    }

    // Ensure the user is attached from authMiddleware
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized user" });
    }

    const newReview = new ProductReview({
      user: req.user._id, // Assign the logged-in user
      product:productId,
      rating,
      comment
    });

    await newReview.save();


    res.status(201).json({ message: "Review added successfully", review: newReview });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get Product review by ID
export const getReviewforProduct = async (req, res) => {
  try {
    const review = await ProductReview.find({ product: req.params.productId }).populate('user','name'); 
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }
    res.status(200).json(review);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};