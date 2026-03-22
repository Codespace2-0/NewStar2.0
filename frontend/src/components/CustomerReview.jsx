import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import Title from "./Title";
import Rating from "./Rating";

const CustomerReview = () => {
  // --- States ---
  const [reviews, setReviews] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form States (New Review)
  const [input, setInput] = useState("");
  const [rating, setRating] = useState(5);

  // Edit States
  const [editingId, setEditingId] = useState(null);
  const [editInput, setEditInput] = useState("");
  const [editRating, setEditRating] = useState(5);

  const brandBlue = "#003366";

  useEffect(() => {
    fetchData();

    // Handle cross-tab or same-tab storage updates
    const handleStorageChange = () => {
      const token = localStorage.getItem("token");
      if (token) {
        fetchUser();
      } else {
        setUser(null);
      }
    };

    window.addEventListener("storage", handleStorageChange);

    // Custom event for same-window updates (since 'storage' event
    // only fires across different tabs by default)
    window.addEventListener("loginStateChange", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("loginStateChange", handleStorageChange);
    };
  }, []);

  // --- Logic: Fetch Data ---
  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      // Fetch Reviews
      const revResponse = await axios.get("http://localhost:5000/api/reviews/");
      setReviews(revResponse.data.slice(0, 3)); // Display latest 3

      // Fetch Active User (if token exists)
      if (token) {
        const userResponse = await axios.get(
          "http://localhost:5000/api/users/active",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        setUser(userResponse.data);
      }
    } catch (error) {
      console.error("Data fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- Logic: Handle Actions ---
  const handleSubmitReview = async () => {
    if (!input.trim()) return toast.warn("Please write a comment.");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/reviews/add",
        { comment: input, rating },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setReviews((prev) => [res.data.review, ...prev.slice(0, 2)]);
      setInput("");
      setRating(5);
      toast.success("Review published!");
    } catch (err) {
      toast.error("Review failed to post.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/reviews/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReviews((prev) => prev.filter((r) => r._id !== id));
      toast.info("Review deleted.");
    } catch (err) {
      toast.error("Delete failed.");
    }
  };

  const handleUpdate = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `http://localhost:5000/api/reviews/${id}`,
        { comment: editInput, rating: editRating },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setReviews((prev) =>
        prev.map((r) => (r._id === id ? res.data.review : r)),
      );
      setEditingId(null);
      toast.success("Review updated.");
    } catch (err) {
      toast.error("Update failed.");
    }
  };

  if (loading)
    return (
      <div className="text-center py-20 opacity-50 uppercase tracking-widest text-xs">
        Loading Reviews...
      </div>
    );

  return (
    <div className="my-28 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]">
      <div className="text-center mb-16">
        <Title text1={"TESTIMONIALS"} text2={"OF LOVE"} />
        <p className="text-[11px] tracking-[0.3em] uppercase text-gray-400 mt-4">
          Verified stories from our New Star family
        </p>
      </div>

      {/* --- Display Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <AnimatePresence mode="popLayout">
          {reviews.map((review) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={review._id}
              className="bg-white p-10 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <Rating
                    value={
                      editingId === review._id ? editRating : review.rating
                    }
                    onRatingChange={
                      editingId === review._id ? setEditRating : null
                    }
                  />
                  <span className="text-[9px] font-bold text-gray-300 uppercase">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {editingId === review._id ? (
                  <textarea
                    className="w-full text-sm border-b border-gray-200 outline-none p-2 italic"
                    value={editInput}
                    onChange={(e) => setEditInput(e.target.value)}
                  />
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed italic font-serif">
                    "{review.comment}"
                  </p>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center">
                <p className="text-[#003366] font-bold text-[11px] tracking-widest uppercase">
                  {review.user.name}
                </p>

                {user?._id === review.user?._id && (
                  <div className="flex gap-4">
                    {editingId === review._id ? (
                      <button
                        onClick={() => handleUpdate(review._id)}
                        className="text-[9px] font-bold uppercase underline"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingId(review._id);
                          setEditInput(review.comment);
                          setEditRating(review.rating);
                        }}
                        className="text-[9px] font-bold text-gray-400 uppercase"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(review._id)}
                      className="text-[9px] font-bold text-red-300 uppercase"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* --- Review Input Form --- */}
      <div className="mt-28 flex justify-center">
        <div className="w-full max-w-xl bg-[#FDFBF7] p-12 border border-gray-100">
          {user ? (
            <div className="text-center space-y-8">
              <h4
                className="text-[11px] font-bold tracking-[0.4em] uppercase"
                style={{ color: brandBlue }}
              >
                Share Your Experience
              </h4>

              <Rating value={rating} onRatingChange={setRating} />

              <textarea
                className="w-full bg-transparent border-b border-gray-200 py-4 outline-none text-sm placeholder:italic text-center"
                placeholder="How did we do?"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />

              <button
                onClick={handleSubmitReview}
                className="px-12 py-4 bg-[#003366] text-white text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-black transition-all"
              >
                Post Review
              </button>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-gray-400 text-[10px] tracking-widest uppercase mb-4">
                You must be signed in to leave a review
              </p>
              <button
                onClick={() => (window.location.href = "/login")}
                className="text-[#003366] font-bold text-[11px] underline"
              >
                SIGN IN
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerReview;
