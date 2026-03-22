import { useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
    assets.hero_img,
    assets.hero_img1,
    assets.hero_img2,
    assets.hero_img3,
];

const Hero = () => {
    const [current, setCurrent] = useState(0);
    const brandBlue = "#003366"; // New Star Signature Blue

    // Auto-play logic
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className='relative w-full h-[600px] md:h-[700px] flex items-center overflow-hidden bg-[#F2EDE4]'>
            
            {/* Background Image Layer with Smart Animation */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className='absolute inset-0 w-full h-full bg-cover bg-center'
                    style={{ backgroundImage: `url(${images[current]})` }}
                />
            </AnimatePresence>

            {/* Editorial Gradient Overlay */}
            <div className='absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent md:from-white/60'></div>

            {/* Content Container */}
            <div className='container mx-auto relative z-10 px-6 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]'>
                <div className='max-w-xl'>
                    
                    {/* Animated Badge */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className='flex items-center gap-2 mb-4'
                    >
                        <span className='w-8 h-[1px]' style={{ backgroundColor: brandBlue }}></span>
                        <p className='font-bold tracking-[0.3em] text-[10px] sm:text-xs uppercase' style={{ color: brandBlue }}>
                            ESTABLISHED 2026
                        </p>
                    </motion.div>

                    {/* Main Heading - Boutique Style */}
                    <motion.h1 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className='text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6'
                        style={{ color: brandBlue }}
                    >
                        TIMELESS STYLE <br /> 
                        <span className='font-serif italic font-normal opacity-80'>For Little Stars</span>
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className='text-sm md:text-base text-gray-700 mb-10 max-w-md leading-relaxed tracking-wide'
                    >
                        Curating a world of comfort and elegance. Discover our handpicked collection of premium fabrics designed for the adventures of childhood.
                    </motion.p>

                    {/* CTA Button - Professional Navy Style */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <Link to="/collection">
                            <motion.button 
                                whileHover={{ scale: 1.02, backgroundColor: "#003366b3" }}
                                whileTap={{ scale: 0.98 }}
                                className="px-12 py-4 bg-[#003366] text-white font-bold text-[11px] tracking-[0.2em] transition-all duration-300 shadow-xl"
                            >
                                SHOP THE COLLECTION
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Navigation Indicators - Minimalist Style */}
            <div className='absolute bottom-12 right-12 flex gap-4 z-20'>
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`transition-all duration-500 rounded-full ${
                            current === index ? "w-12 h-[2px] bg-[#003366]" : "w-6 h-[2px] bg-gray-300"
                        }`}
                        aria-label={`Slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}

export default Hero;