import { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext';
import ProductItem from './ProductItem';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion';

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);
    const [featured, setFeatured] = useState(null);

    const brandBlue = "#003366";

    useEffect(() => {
        if (products && products.length > 0) {
            const bestProduct = products.filter((item) => item.bestseller);
            // Smart Fallback logic
            const displayList = bestProduct.length > 0 ? bestProduct : products.slice(5, 11);
            
            setFeatured(displayList[0]); 
            setBestSeller(displayList.slice(1, 5)); 
        }
    }, [products]);

    return (
        <section className='my-24 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]'>
            
            {/* Header with New Star Branding */}
            <div className='flex flex-col md:flex-row items-end justify-between mb-16 border-b border-gray-100 pb-8'>
                <div className='text-left'>
                    {/* Fixed Title Component with two props */}
                    <Title text1={"TOP"} text2={"SELLING"} />
                    <p className='text-gray-400 text-xs mt-3 font-bold tracking-[0.3em] uppercase'>Curated Excellence</p>
                </div>
                <Link to="/collection" className='hidden md:block text-[10px] font-black tracking-widest hover:opacity-50 transition-all underline underline-offset-8' style={{ color: brandBlue }}>
                    EXPLORE ALL —→
                </Link>
            </div>

            {/* Asymmetrical Boutique Layout */}
            <div className='flex flex-col lg:flex-row gap-12'>
                
                {/* 1. Featured Spotlight (The Hero Product) */}
                {featured && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className='lg:w-2/5 group cursor-pointer relative'
                    >
                        <div className='relative overflow-hidden rounded-sm bg-[#F2EDE4] aspect-[4/5] shadow-2xl shadow-gray-200'>
                            <div className='absolute top-6 left-6 z-10 bg-[#003366] text-white px-5 py-1.5 text-[9px] font-bold tracking-widest uppercase'>
                                Signature Piece
                            </div>
                            <img 
                                src={featured.image[0]} 
                                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000' 
                                alt={featured.name} 
                            />
                            {/* Glassmorphism Info Box */}
                            <div className='absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md p-8 border border-white/20 transition-all duration-500 group-hover:bg-white'>
                                <h3 className='text-xl font-bold tracking-tight mb-2' style={{ color: brandBlue }}>{featured.name}</h3>
                                <div className='flex justify-between items-center'>
                                    <p className='text-sm font-serif italic text-gray-600'>Starting from Rs.{featured.price}</p>
                                    <span className='text-[10px] font-bold tracking-widest border-b border-[#003366]' style={{ color: brandBlue }}>VIEW STAR</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 2. Secondary Grid (Refined Cards) */}
                <div className='lg:w-3/5 grid grid-cols-2 gap-8'>
                    {bestSeller.map((item, index) => (
                        <motion.div
                            key={item._id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className='relative'
                        >
                            <div className='bg-white p-4 rounded-sm border border-gray-100 hover:border-[#003366]/20 transition-all duration-500 hover:shadow-xl hover:shadow-gray-100'>
                                <ProductItem 
                                    id={item._id} 
                                    image={item.image} 
                                    name={item.name} 
                                    price={item.price} 
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Mobile View All */}
            <div className='md:hidden mt-12 text-center'>
                <Link to="/collection" className='text-[10px] font-bold tracking-[0.2em] border-b-2 border-[#003366] pb-2' style={{ color: brandBlue }}>
                    VIEW ALL BEST SELLERS
                </Link>
            </div>
        </section>
    );
}

export default BestSeller;