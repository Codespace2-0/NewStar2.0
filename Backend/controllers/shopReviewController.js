import ShopReview from "../models/ShopReview.js";

// Add a new review with a hardcoded rating of 5
export const addReview = async (req, res) => {
  try {
    const { comment, rating } = req.body;

    if (!comment || !rating) {
      return res.status(400).json({ message: "Comment and rating are required." });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5." });
    }

    // Ensure the user is attached from authMiddleware
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized user" });
    }

    const newReview = new ShopReview({
      user: req.user._id, // Assign the logged-in user
      rating,
      comment
    });

    await newReview.save();


    res.status(201).json({ message: "Review added successfully", review: newReview });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// Get all reviews
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await ShopReview.find().sort({ createdAt: -1 }).populate('user','name').exec();
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get a single review by ID
export const getReview = async (req, res) => {
  try {
    const review = await ShopReview.findById(req.params.id); 
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }
    res.status(200).json(review);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update a review 
export const updateReview = async (req, res) => {
  try {
    const { comment,rating } = req.body;
    const review = await ShopReview.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    review.comment = comment || review.comment;
    review.rating = rating || review.rating;

    await review.save();
    res.status(200).json({ message: "Review updated successfully", review });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete a review
export const deleteReview = async (req, res) => {
  try {
    const review = await ShopReview.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }
    res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
