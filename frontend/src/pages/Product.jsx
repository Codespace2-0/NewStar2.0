import  { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import ProductDetailsTabs from '../components/ProductDetailsTab';
import Rating from '../components/Rating';

const Product = () => {
  const { productId } = useParams();
  const { products, currency,reviewStats } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [size, setSize] = useState("");
  const [image, setImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const userId = localStorage.getItem("userId");

  const handleAddToCart = async () => {
    if (!userId) {
      window.location.href = "/login";
      return;
    }

    if (productData.sizes && productData.sizes.length > 0 && !size) {
      setMessage({ type: "error", text: "Please select a size" });
      return;
    }

    try {
      setLoading(true);
      setMessage(null);

      const response = await fetch("http://localhost:5000/api/cart/addToCart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          productId: productData._id,
          quantity,
          size // This will now be properly used in the backend
        }),
      });

      

      const data = await response.json();
      
      if (data.success) {
        setMessage({ type: "success", text: "Added to cart successfully" });
      } else {
        setMessage({ type: "error", text: data.message || "Failed to add to cart" });
      }
    } catch (error) {
      console.error("Add to cart error:", error);
      setMessage({ type: "error", text: "Failed to add to cart. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    handleAddToCart();     // your existing logic
  };

  useEffect(() => {
    if (message && message.type === "success") {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);


  const fetchProductData = () => {
    const foundProduct = products.find(item => item._id === productId);
    if (foundProduct) {
      setProductData(foundProduct);
      setImage(foundProduct.image[0]);
      if (foundProduct.sizes && foundProduct.sizes.length > 0) {
        setSize(foundProduct.sizes[0]);
      }
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 my-20 mx-20 '>
      {/* Product display code - unchanged */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row '>
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData.image.map((item, index) => (
              <img 
                key={index} 
                onClick={() => setImage(item)} 
                className={`w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer rounded-xl ${item === image ? 'border-2 border-[#5FBD4C] dark:border-[#4e8351]' : ''}`} 
                src={item} 
                alt={`${productData.name} view ${index + 1}`} 
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%] '>
            <img className='w-full h-auto rounded-xl' src={image} alt={productData.name} />
          </div>
        </div>

        {/* Product Info */}
        <div className='flex-1 '>
          <h1 className='font-medium text-4xl mt-2 mb-4 dark:text-gray-100'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <Rating value={reviewStats.average} />
            <p className='dark:text-gray-200'>({reviewStats.total})</p>
          </div>
          <p className='mt-5 text-2xl font-medium dark:text-gray-200'>{currency}{productData.price}.00</p>
          <p className='mt-5 text-gray-500 md:w-4/5 dark:text-gray-400'>{productData.description}</p>
          
          {/* Size selection */}
          {productData.sizes && productData.sizes.length > 0 ? (
            <div className='flex flex-col gap-4 my-8'>
              <p className='dark:text-gray-300'>Select Size</p>
              <div className='flex gap-2'>
                {productData.sizes.map((item, index) => (
                  <button 
                    key={index} 
                    onClick={() => setSize(item)} 
                    className={`border py-2 px-4  rounded-lg ${item === size ? "bg-black text-gray-100 dark:bg-white dark:text-gray-900" : "dark:text-gray-100"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          
          {/* Quantity adjustment */}
          <div className='flex flex-row gap-12 items-center  mb-6'>
            <div className='flex flex-row gap-4'>
              <span className='dark:text-gray-300'>Quantity : </span>
              <div className='flex items-center border  border-gray-600 dark:border-gray-100 rounded-2xl dark:text-gray-200'>
              <button 
                className='px-3 py-1 bg-gray-100 dark:bg-[#0e0e18]  rounded-2xl'
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <span className='px-4 py-1'>{quantity}</span>
              <button 
                className='px-3 py-1 bg-gray-100 dark:bg-[#0e0e18] rounded-2xl '
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
              </div>
            </div>
            <button 
            onClick={handleClick} 
            className='bg-black text-white dark:bg-white dark:text-black px-14 py-2 text-sm active:bg-gray-700 disabled:bg-gray-400 rounded-2xl'
            disabled={loading}
          >
            {loading ? "ADDING..." : "ADD TO CART"}
          </button>
          </div>
          
          

          {message && (
            <div className={`mt-4 p-2 text-center ${
              message.type === "success" ? "bg-green-100 text-green-800 " : "bg-red-100 text-red-800"
            }`}>
              {message.text}
            </div>
          )}

          <hr className='mt-8 w-full' />
        </div>
      </div>

      {/* Product description - unchanged */}
      <ProductDetailsTabs ProId={productId}/>

      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : (
    <div className='flex justify-center items-center h-64'>
      <p>Loading product...</p>
    </div>
  );
}

export default Product;