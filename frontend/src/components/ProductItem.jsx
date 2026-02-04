import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Rating from "../components/Rating";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price, rating, numReviews }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link
      to={`/product/${id}`}
      onClick={() => window.scrollTo(0, 0)}
      className="text-gray-700 dark:text-gray-200 cursor-pointer"
    >
      <div className=" overflow-hidden rounded-lg shadow-md ">
        <img
          className="hover:scale-95 rounded-lg transition ease-in-out"
          src={image[0]}
          alt=""
        />
      </div>

      <p className="pt-3 pb-1 text-sm">{name}</p>
      <Rating
        value={rating}
        text={`${numReviews ? numReviews`reviews` : ""} `}
      />
      <p className="text-sm font-medium">
        {currency}
        {price}.00
      </p>
    </Link>
  );
};

export default ProductItem;
