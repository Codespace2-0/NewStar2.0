import { useContext, useEffect, useState } from 'react';
import Title from './Title';
import { ShopContext } from '../context/ShopContext';
import ProductItem from './ProductItem';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion';

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const brandBlue = "#003366";

    useEffect(() => {
        if (products && products.length > 0) {
            // Slice the most recent 10 products
            setLatestProducts(products.slice(0, 10));
            setLoading(false);
        }
    }, [products]);

    // Professional Skeleton Loader for Boutique UX
    const SkeletonCard = () => (
        <div className="animate-pulse flex flex-col gap-4">
            <div className="bg-gray-100 aspect-[3/4] rounded-sm w-full"></div>
            <div className="h-3 bg-gray-100 rounded w-3/4 mx-auto"></div>
            <div className="h-3 bg-gray-100 rounded w-1/2 mx-auto"></div>
        </div>
    );

    return (
        <section className='my-20 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]'>
            
            {/* --- Animated Header --- */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className='text-center py-12'
            >
                {/* Fixed Title logic for New Star */}
                <Title text1={"NEW"} text2={"ARRIVALS"} />
                <p className='w-3/4 m-auto text-xs sm:text-sm text-gray-500 mt-4 tracking-widest uppercase opacity-70'>
                    Handpicked elegance for your little stars
                </p>
            </motion.div>

            {/* --- Product Grid --- */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 gap-y-14'>
                {loading ? (
                    [...Array(10)].map((_, i) => <SkeletonCard key={i} />)
                ) : (
                    latestProducts.map((item, index) => (
                        <motion.div
                            key={item._id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -8 }}
                            className="group"
                        >
                            <div className="bg-white p-2 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-gray-200">
                                <ProductItem 
                                    id={item._id} 
                                    image={item.image} 
                                    name={item.name} 
                                    price={item.price} 
                                />
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            {/* --- Professional Boutique CTA --- */}
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="flex justify-center mt-20"
            >
                <Link 
                    to="/collection"
                    className="group relative inline-flex items-center overflow-hidden px-12 py-4 border border-[#003366] transition-all duration-500 hover:bg-[#003366]"
                >
                    <span className="text-[10px] font-bold tracking-[0.3em] text-[#003366] group-hover:text-white transition-colors">
                        EXPLORE ENTIRE COLLECTION
                    </span>
                    <svg 
                        className="w-4 h-4 ml-3 text-[#003366] group-hover:text-white transform group-hover:translate-x-1 transition-all" 
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </Link>
            </motion.div>

        </section>
    );
};

export default LatestCollection;