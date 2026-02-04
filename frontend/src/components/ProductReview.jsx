import { useState, useEffect,useContext } from "react";
import axios from "axios";
import Title from "./Title";
import Rating from "./Rating";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FiSend } from 'react-icons/fi';
import { ShopContext } from '../context/ShopContext';


const ProductReview = ({ProductId}) => {

  const [reviews, setReviews] = useState([]);
  const [reviews2, setReviews2] = useState([]);
  const [input, setInput] = useState("");
  const [rating, setRating] = useState(0);
  const [user, setUser] = useState(null);
  const [hover, setHover] = useState(null);

  const { setReviewStats } = useContext(ShopContext);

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

  const fetchProductReviews = async (productId) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/productreviews/${productId}`);
      const allReviews = response.data;
      const limitedReviews = allReviews.slice(0, 3);
      setReviews2(allReviews);
      setReviews(limitedReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };
  
  console.log(reviews);

  useEffect(() => {
    fetchProductReviews(ProductId);
    fetchUser(); 
    
    
  }, [ProductId]);

  useEffect(() => {
    const totalReviews = reviews2.length;
  
    const averageRating =
      totalReviews > 0
        ? reviews2.reduce((sum, review) => sum + review.rating, 0) / totalReviews
        : 0;
  
    setReviewStats({ total: totalReviews, average: averageRating });
  }, [reviews2]);


  const handleSubmit = async () => {
    console.log({ comment: input, rating: rating, productId: ProductId });

    if (input.trim()) {
      try {
        const usertoken = localStorage.getItem("token");
        if (!usertoken) {
          alert("You must be logged in to submit a review.");
          return;
        }

        const response = await axios.post(
          "http://localhost:5000/api/productreviews/add",
          { comment: input,rating: rating, productId:ProductId },
          { headers: { Authorization: `Bearer ${usertoken}` } }
        );

        // Update reviews list after submitting a new review
        //setReviews((prevReviews) => [response.data.review, ...prevReviews]);

        // Clear input and reset rating
        setInput("");
        setRating(0);
        //location.reload();

        await fetchUser();
        await fetchProductReviews(ProductId);
        

      } catch (error) {
        console.error("Error adding review:", error.response?.data || error);
        alert(error.response?.data?.message || "Something went wrong!");
      }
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
        <Title text1={"OUR HAPPY CUSTOMER"} />
        <div className="flex lg:flex-row gap-12 flex-col ">
        <div className="flex flex-col gap-4 lg:w-[100%] lg:border-r lg:pr-8 border-r-gray-400 ">
            {reviews.length > 0 ? (
            reviews.map((review) => (
            <div
                key={review._id}
                className="flex flex-col p-4  bg-white dark:bg-black  rounded-lg shadow-md  pl-5 pt-5  "
            >
            <div>
                <p className="text-lg text-center text-yellow-500 mb-2">
                <Rating value={review.rating} />
                </p>
                <p className="font-bold text-lg">{(review.user.name).toUpperCase()}</p>
                <p className="mt-2 font-light text-sm poppins-extralight">
                    {capitalizeSentence(review.comment)}
                </p>
                <p className="mt-2 font-light text-sm poppins-extralight">
                    Reviewed On: {new Date(review.createdAt).toLocaleDateString()}
                </p>

                

                {/* {user && user._id === review.user._id && (
                <div className="flex gap-2 py-2 text-sm">
                    {/* <button>Delete</button>
                    <button>Update</button> }
                </div>
                )} */}
                </div>
            </div>
            ))
            ) : (
            <p className="text-center w-full">No reviews yet.</p>
            )}
        </div>


        {user ? (
          <div className="flex lg:flex-row sm:flex-col flex-col gap-4">
          <div className="p-4 mt-6 rounded-lg lg:w-full sm:w-full w-full">

            <label className="block mt-2  text-2xl font-bold mb-6">Rate Our Product</label>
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
              className="text-yellow-400 dark:text-yellow-300 transition-transform hover:scale-110"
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
          {/* <div className="p-4 mt-6 py-[2%] rounded-lg lg:w-1/2 sm:w-full w-full">
            <p className="text-3xl font-bold text-center">Review Summary</p>
            <ReviewSummary averageRating={averageRating} totalReviews={totalReviews} reviews={reviews2}/>
          </div> */}
          </div>
        ) : (
          <p className="text-center text-red-500 mt-4">
            You must be logged in to submit a review.
          </p>
        )}
        </div>
      </div>
    </div>
  );
};

export default ProductReview;
