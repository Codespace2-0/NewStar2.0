import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import { motion, AnimatePresence } from 'framer-motion';

const Product = () => {
    const { productId } = useParams();
    const navigate = useNavigate();
    const { products, currency } = useContext(ShopContext);
    const [productData, setProductData] = useState(null);
    const [size, setSize] = useState("");
    const [image, setImage] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const userId = localStorage.getItem("userId");

    const brandBlue = "#003366";

    const handleAddToCart = async () => {
        if (!userId) {
            navigate("/login");
            return;
        }

        if (productData.sizes && productData.sizes.length > 0 && !size) {
            setMessage({ type: "error", text: "Please select a size to continue" });
            return;
        }

        try {
            setLoading(true);
            const response = await fetch("http://localhost:5000/api/cart/addToCart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId,
                    productId: productData._id,
                    quantity,
                    size 
                }),
            });

            const data = await response.json();
            if (data.success) {
                setMessage({ type: "success", text: "Successfully added to your collection" });
            } else {
                setMessage({ type: "error", text: data.message });
            }
        } catch (error) {
            setMessage({ type: "error", text: "Connectivity error. Please try again." });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (products.length > 0) {
            const foundProduct = products.find(item => item._id === productId);
            if (foundProduct) {
                setProductData(foundProduct);
                setImage(foundProduct.image[0]);
                if (foundProduct.sizes?.length > 0) setSize(foundProduct.sizes[0]);
            }
        }
    }, [productId, products]);

    return productData ? (
        <div className='pt-32 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] mb-20'>
            
            {/* Main Product Layout */}
            <div className='flex gap-16 flex-col lg:flex-row'>
                
                {/* --- Left: Image Section --- */}
                <div className='flex-1 flex flex-col-reverse gap-4 md:flex-row'>
                    <div className='flex md:flex-col overflow-x-auto justify-between md:justify-start md:w-[18%] w-full gap-3'>
                        {productData.image.map((item, index) => (
                            <motion.img 
                                whileHover={{ scale: 1.05 }}
                                key={index} 
                                onClick={() => setImage(item)} 
                                className={`w-[22%] md:w-full cursor-pointer rounded-sm transition-all duration-300 ${item === image ? 'ring-1 ring-[#003366] opacity-100' : 'opacity-60 hover:opacity-100'}`} 
                                src={item} 
                                alt="View" 
                            />
                        ))}
                    </div>
                    <div className='flex-1 bg-[#FDFBF7] p-4 rounded-sm'>
                        <motion.img 
                            key={image}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className='w-full h-auto object-cover' 
                            src={image} 
                            alt={productData.name} 
                        />
                    </div>
                </div>

                {/* --- Right: Product Details --- */}
                <div className='flex-1 py-2'>
                    <h1 className='text-3xl font-bold tracking-tight uppercase' style={{ color: brandBlue }}>{productData.name}</h1>
                    
                    {/* Rating & Reviews */}
                    <div className='flex items-center gap-1 mt-4'>
                        {[...Array(4)].map((_, i) => (
                            <img key={i} className='w-3' src={assets.star_icon} alt="star" />
                        ))}
                        <img className='w-3 opacity-30' src={assets.star_icon} alt="star" />
                        <p className='pl-3 text-xs font-bold text-gray-400 tracking-widest'>(122 REVIEWS)</p>
                    </div>

                    <p className='mt-8 text-2xl font-light' style={{ color: brandBlue }}>{currency} {productData.price.toLocaleString()}</p>
                    <p className='mt-6 text-gray-500 text-sm leading-relaxed md:w-11/12'>{productData.description}</p>
                    
                    {/* Size Selector */}
                    {productData.sizes?.length > 0 && (
                        <div className='my-10'>
                            <p className='text-xs font-bold tracking-[0.2em] uppercase mb-4' style={{ color: brandBlue }}>Select Size</p>
                            <div className='flex gap-3'>
                                {productData.sizes.map((item, index) => (
                                    <button 
                                        key={index} 
                                        onClick={() => setSize(item)} 
                                        className={`w-12 h-12 flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${item === size ? "bg-[#003366] text-white border-[#003366]" : "bg-white text-gray-600 border-gray-200 hover:border-black"}`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {/* Quantity & Actions */}
                    <div className='flex flex-col sm:flex-row items-center gap-6 mb-10'>
                        <div className='flex items-center border border-gray-200'>
                            <button className='px-4 py-3 hover:bg-gray-50' onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                            <span className='px-6 py-3 text-xs font-bold'>{quantity}</span>
                            <button className='px-4 py-3 hover:bg-gray-50' onClick={() => setQuantity(quantity + 1)}>+</button>
                        </div>
                        
                        <button 
                            onClick={handleAddToCart} 
                            className='flex-1 w-full sm:w-auto bg-[#003366] text-white px-12 py-4 text-[11px] font-bold tracking-[0.2em] hover:opacity-80 transition-all duration-500 shadow-xl shadow-[#003366]/10 disabled:bg-gray-300'
                            disabled={loading}
                        >
                            {loading ? "ADDING..." : "ADD TO CART"}
                        </button>
                    </div>

                    {/* Dynamic Message Display */}
                    <AnimatePresence>
                        {message && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className={`p-4 text-[11px] font-bold tracking-widest text-center uppercase mb-6 ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
                            >
                                {message.text}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <hr className='border-gray-100' />

                    {/* Selling Points */}
                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8'>
                        <div className='flex flex-col items-center sm:items-start text-center sm:text-left gap-1'>
                            <p className='text-[10px] font-bold uppercase tracking-widest'>Original</p>
                            <p className='text-[9px] text-gray-400'>100% Quality Guaranteed</p>
                        </div>
                        <div className='flex flex-col items-center sm:items-start text-center sm:text-left gap-1'>
                            <p className='text-[10px] font-bold uppercase tracking-widest'>Secure</p>
                            <p className='text-[9px] text-gray-400'>Cash on Delivery Available</p>
                        </div>
                        <div className='flex flex-col items-center sm:items-start text-center sm:text-left gap-1'>
                            <p className='text-[10px] font-bold uppercase tracking-widest'>Exchange</p>
                            <p className='text-[9px] text-gray-400'>7-Day Easy Return Policy</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs Section */}
            <div className='mt-24'>
                <div className='flex border-b border-gray-100'>
                    <button className='px-10 py-4 text-[11px] font-bold tracking-[0.2em] border-b-2 border-[#003366] text-[#003366]'>DESCRIPTION</button>
                    <button className='px-10 py-4 text-[11px] font-bold tracking-[0.2em] text-gray-400'>REVIEWS (122)</button>
                </div>
                <div className='p-8 md:p-12 text-sm text-gray-500 leading-relaxed bg-[#FDFBF7]'>
                    <p className='mb-6'>Our <strong>New Star</strong> garments are crafted with the utmost care, ensuring that style never comes at the cost of comfort. Each piece undergoes rigorous quality testing to stand up to the most adventurous little stars.</p>
                    <p>Designed with premium, breathable fabrics, this piece ensures all-day comfort for your child while maintaining a sophisticated boutique aesthetic that is perfect for any occasion.</p>
                </div>
            </div>

            <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
        </div>
    ) : (
        <div className='flex justify-center items-center h-screen'>
            <div className='animate-pulse text-[#003366] tracking-[0.5em] font-bold'>NEW STAR...</div>
        </div>
    );
}

export default Product;