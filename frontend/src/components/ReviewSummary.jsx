import { AiFillStar } from "react-icons/ai";

const ReviewSummary = ({ averageRating, totalReviews, reviews }) => {
  // Step 1: Count ratings
  const ratingCount = [0, 0, 0, 0, 0]; // index 0 = 1-star, index 4 = 5-star
  reviews.forEach((review) => {
    const rating = Math.floor(review.rating); // Ensure it's an integer
    if (rating >= 1 && rating <= 5) ratingCount[rating - 1]++;
  });

  return (
    <div className="p-6 mt-2 rounded-lg w-full ">
      {/* Average Rating */}
      <div className="flex flex-col items-center">
        <div className="text-4xl font-bold text-yellow-500 flex items-center gap-2">
          <AiFillStar  className="text-yellow-400 dark:text-yellow-100 glow-star text-5xl" />
          {averageRating.toFixed(1)}
        </div>
        <p className="text-sm text-gray-500  dark:text-gray-200 mt-1">{totalReviews} reviews</p>
      </div>

      {/* Rating Distribution */}
      <div className="mt-6 space-y-2 px-4 bg-white dark:bg-black rounded-lg py-4 shadow-md   ">
        {[5, 4, 3, 2, 1].map((star, index) => {
          const count = ratingCount[star - 1];
          const percentage = totalReviews ? (count / totalReviews) * 100 : 0;

          return (
            <div key={star} className="flex items-center gap-2 ">
              <p className="w-6 text-sm font-medium text-gray-700 dark:text-gray-200">{star}</p>
              <AiFillStar className="text-yellow-400 text-sm" />
              <div className="w-full h-3 bg-gray-300 rounded">
                <div
                  className="h-3 bg-yellow-400 rounded"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600 w-10 ">({count})</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReviewSummary;
