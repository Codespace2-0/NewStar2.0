import React from 'react';
import { motion } from 'framer-motion';

const NewsletterBox = () => {
    const brandBlue = "#003366";

    const onSubmitHandler = (event) => {
        event.preventDefault();
        // Add your logic here
    };

    return (
        <section className="px-4 sm:px-[5vw] mb-20">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#F2EDE4] py-12 md:py-16 px-6 md:px-20 rounded-none flex flex-col lg:flex-row justify-between items-center gap-10"
            >
                {/* Branding Text */}
                <div className="flex-1">
                    <h2 
                        className="text-2xl md:text-3xl font-bold tracking-tight mb-3" 
                        style={{ color: brandBlue }}
                    >
                        JOIN THE <span className="font-serif italic font-normal">New Star</span> CIRCLE
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base max-w-md">
                        Subscribe to receive early access to new collections, seasonal styling tips, and exclusive boutique offers.
                    </p>
                </div>

                {/* Professional Minimalist Form */}
                <form 
                    onSubmit={onSubmitHandler}
                    className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-0 border-b border-gray-400 focus-within:border-[#003366] transition-all duration-500"
                >
                    <input
                        className="bg-transparent w-full sm:w-80 py-3 px-2 outline-none text-sm placeholder:text-gray-400 placeholder:tracking-widest"
                        type="email"
                        placeholder="ENTER YOUR EMAIL"
                        required
                    />
                    <button
                        className="w-full sm:w-auto bg-transparent py-3 px-6 text-[11px] font-bold tracking-[0.2em] transition-all hover:opacity-50"
                        style={{ color: brandBlue }}
                        type="submit"
                    >
                        SUBSCRIBE
                    </button>
                </form>
            </motion.div>
            
            {/* Trust Badge / Subtle Detail */}
            <p className='text-center text-[10px] text-gray-400 mt-6 tracking-[0.3em] uppercase'>
                Unsubscribe at any time. View our Privacy Policy.
            </p>
        </section>
    );
};

export default NewsletterBox;