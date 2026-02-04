import { useState, useEffect } from "react";
import axios from "axios";
import Title from "./Title";
import Rating from "./Rating";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import ReviewSummary from "./ReviewSummary";
import { FiSend } from 'react-icons/fi';

const CustomerReview = () => {
  const [reviews, setReviews] = useState([]);
  const [reviews2, setReviews2] = useState([]);
  const [input, setInput] = useState("");
  const [rating, setRating] = useState(0);
  const [user, setUser] = useState(null);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [editInput, setEditInput] = useState("");
  const [editRating, setEditRating] = useState(5);
  const [hover, setHover] = useState(null);

  const fetchUser = async () => {
    try {
      const usertoken = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5000/api/users/active", {
        headers: {
          Authorization: `Bearer ${usertoken}`,
        },
      });
      setUser(response.data);
    } catch (error) {
      console.error("Error fetching active user data", error);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/reviews/");
      const allReviews=response.data;
      const limitedReviews=allReviews.slice(0,3);
      setReviews2(allReviews);
      setReviews(limitedReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  useEffect(() => {
    fetchReviews();
    fetchUser();  
  }, []);

const totalReviews = reviews2.length;

const averageRating =
  totalReviews > 0
    ? reviews2.reduce((sum, review) => sum + review.rating, 0) / totalReviews
    : 0;

  const handleSubmit = async () => {
    if (input.trim()) {
      try {
        const usertoken = localStorage.getItem("token");
        if (!usertoken) {
          alert("You must be logged in to submit a review.");
          return;
        }

        const response = await axios.post(
          "http://localhost:5000/api/reviews/add",
          { comment: input, rating },
          { headers: { Authorization: `Bearer ${usertoken}` } }
        );

        // Update reviews list after submitting a new review
        //setReviews((prevReviews) => [response.data.review, ...prevReviews]);

        // Clear input and reset rating
        setInput("");
        setRating(0);
        //location.reload();

        await fetchUser();
        await fetchReviews();
        

      } catch (error) {
        console.error("Error adding review:", error.response?.data || error);
        alert(error.response?.data?.message || "Something went wrong!");
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to delete a review.");
        return;
      }

      await axios.delete(`http://localhost:5000/api/reviews/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Remove the deleted review from the state
      setReviews((prevReviews) => prevReviews.filter((review) => review._id !== id));
      //location.reload();

      await fetchReviews();

    } catch (error) {
      console.error("Error deleting review:", error);
    }
  };

  const startEdit = (review) => {
    setEditingReviewId(review._id);
    setEditInput(review.comment);
    setEditRating(review.rating);
  };

  const cancelEdit = () => {
    setEditingReviewId(null);
    setEditInput("");
    setEditRating(5);
  };

  const handleUpdate = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to update a review.");
        return;
      }

      const response = await axios.put(
        `http://localhost:5000/api/reviews/${id}`,
        { comment: editInput, rating: editRating },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const updatedReview = response.data.review;

      // Update the reviews state with the updated review
      setReviews((prevReviews) =>
        prevReviews.map((r) => (r._id === id ? updatedReview : r))
      );

      //location.reload();
      await fetchReviews();

      cancelEdit();
    } catch (error) {
      console.error("Error updating review:", error);
      alert("Failed to update review.");
    }
  };

  const capitalizeSentence = (sentence) =>{
    return sentence
      .toLowerCase()
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  return (
    
    <div className="my-10 ">
      <div className="text-3xl">
        <Title text1={"OUR HAPPY CUSTOMERS"} />
        <div className="flex flex-wrap gap-4 ">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div key={review._id} className="flex-1 p-4 bg-white dark:bg-black border-[4px] dark:text-gray-200 border-[#A8FFAB] dark:border-[#4e8351] rounded-lg shadow-md max-w-sm pl-5 pt-5">

                {editingReviewId === review._id ? (
                  <>
                    <textarea
                      className="w-full p-2 mt-2 border rounded dark:bg-black"
                      rows={3}
                      value={editInput}
                      onChange={(e) => setEditInput(e.target.value)}
                    />
                    <select
                      value={editRating}
                      onChange={(e) => setEditRating(Number(e.target.value))}
                      className="w-full mt-2 p-2 border rounded dark:bg-black"
                    >
                      <option value="1">⭐ - Poor</option>
                      <option value="2">⭐⭐ - Fair</option>
                      <option value="3">⭐⭐⭐ - Good</option>
                      <option value="4">⭐⭐⭐⭐ - Very Good</option>
                      <option value="5">⭐⭐⭐⭐⭐ - Excellent</option>
                    </select>

                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => handleUpdate(review._id)}
                        className="px-4 py-2 text-white  bg-green-500 rounded-lg w-full"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="px-4 py-2 text-white bg-gray-500 rounded-lg w-full"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-lg text-center text-yellow-200 mb-5">
                      <Rating value={review.rating} />
                    </p>
                    <p className="font-bold ">{(review.user.name).toUpperCase()}</p>
                    <p className="mt-2 font-light text-xl poppins-extralight">{capitalizeSentence(review.comment)}</p>
                    <p className="mt-2 font-light text-sm poppins-extralight">Reviewed On :{new Date(review.createdAt).toLocaleDateString()}</p>
                    
                  </>
                )}

                {user && user._id === review.user._id && (
                  <div className="flex gap-2 py-4">
                    <button
                      onClick={() => handleDelete(review._id)}
                      className="mt-2 px-4 py-2 text-white text-sm bg-red-500 rounded-lg w-1/2"
                    >
                      Delete
                    </button>
                    {editingReviewId !== review._id && (
                      <button
                        onClick={() => startEdit(review)}
                        className="mt-2 px-4 py-2 text-white text-sm bg-blue-500 rounded-lg w-1/2"
                      >
                        Update
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-center w-full">No reviews yet.</p>
          )}
        </div>

        {user ? (
          <div className="flex lg:flex-row sm:flex-col flex-col gap-4">
          <div className="p-4 mt-6 rounded-lg lg:w-1/2 sm:w-full w-full dark:text-gray-200">

            <label className="block mt-2  text-2xl font-bold mb-6 ">Rate Us</label>
            <div className="flex space-x-1 text-5xl mx-8">
            {[1, 2, 3, 4, 5].map((star) => {
            const isFilled = hover >= star || (!hover && rating >= star);
            return (
            <button
              key={star}
              type="button"
              onClick={() => setRating(rating === star ? 0 : star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(null)}
              className="text-yellow-400 dark:text-yellow-200 transition-transform hover:scale-110"
            >
              {isFilled ? <AiFillStar /> : <AiOutlineStar />}
            </button>
            );
            })}
            </div>

            <label className="block text-2xl font-bold mb-2 mt-8">Please leave us a Review</label>
            <div className="relative">
              <textarea
                className="w-full p-2 pr-10 rounded-lg text-lg dark:bg-black resize-none"
                rows="3"
                placeholder="Write your review here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              ></textarea>
            
              <button
                onClick={handleSubmit}
                className="absolute bottom-4 right-4 text-[#85D375] dark:text-[#4e8351] hover:text-[#557258] dark:hover:text-[#a1c2a4]"
              >
                <FiSend className="text-2xl" />
              </button>
            </div>
          </div>
          <div className="p-4 mt-6 py-[2%] rounded-lg lg:w-1/2 sm:w-full w-full">
            <p className="text-3xl font-bold text-center dark:text-gray-200">Review Summary</p>
            <ReviewSummary averageRating={averageRating} totalReviews={totalReviews} reviews={reviews2}/>
          </div>
          </div>
        ) : (
          <p className="text-center text-red-500 mt-4">
            You must be logged in to submit a review.
          </p>
        )}
      </div>
    </div>
  );
};

export default CustomerReview;
