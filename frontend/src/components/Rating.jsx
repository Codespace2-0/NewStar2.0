const Rating = ({ value, color = "#003366", onRatingChange = null }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((index) => (
        <svg
          key={index}
          onClick={() => onRatingChange && onRatingChange(index)}
          className={`w-3 h-3 ${
            onRatingChange
              ? "cursor-pointer hover:scale-120 transition-transform"
              : ""
          }`}
          viewBox="0 0 20 20"
          fill={index <= value ? color : "none"}
          stroke={index <= value ? color : "#D1D5DB"}
          strokeWidth="1.5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.363 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 00-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
};

export default Rating;
