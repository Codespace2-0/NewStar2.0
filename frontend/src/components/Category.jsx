import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Title from './Title';

const Category = () => {
    const brandBlue = "#003366";

    return (
        <section className="w-full py-16 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]">
            {/* Header Section */}
            <div className="text-center mb-12">
                <Title text1={"BROWSE BY"} text2={"DRESS TYPE"} />
            </div>

            {/* Bento Grid Layout - Balanced and Modern */}
            <div className="grid grid-cols-12 grid-rows-2 gap-4 h-[600px] md:h-[500px]">
                
                {/* Night Wear - Column Span 4 */}
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="relative col-span-12 md:col-span-4 row-span-1 rounded-sm overflow-hidden group cursor-pointer"
                >
                    <Link to='/Collection'>
                        <img src={assets.night_wear} alt="Night Wear" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500"></div>
                        <div className="absolute bottom-6 left-6">
                            <p className="text-white font-bold tracking-[0.2em] uppercase text-sm border-b-2 border-white pb-1">Night Wear</p>
                        </div>
                    </Link>
                </motion.div>

                {/* Tshirts - Column Span 8 */}
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="relative col-span-12 md:col-span-8 row-span-1 rounded-sm overflow-hidden group cursor-pointer"
                >
                    <Link to='/Collection'>
                        <img src={assets.tshirt_category} alt="Tshirts" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500"></div>
                        <div className="absolute bottom-6 left-6">
                            <p className="text-white font-bold tracking-[0.2em] uppercase text-sm border-b-2 border-white pb-1">Tshirts</p>
                        </div>
                    </Link>
                </motion.div>

                {/* Trousers - Column Span 7 */}
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="relative col-span-12 md:col-span-7 row-span-1 rounded-sm overflow-hidden group cursor-pointer"
                >
                    <Link to='/Collection'>
                        <img src={assets.trousers_cat} alt="Trousers" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500"></div>
                        <div className="absolute bottom-6 left-6">
                            <p className="text-white font-bold tracking-[0.2em] uppercase text-sm border-b-2 border-white pb-1">Trousers</p>
                        </div>
                    </Link>
                </motion.div>

                {/* New Born - Column Span 5 */}
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="relative col-span-12 md:col-span-5 row-span-1 rounded-sm overflow-hidden group cursor-pointer"
                >
                    <Link to='/Collection'>
                        <img src={assets.newborn_cat} alt="New Born" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500"></div>
                        <div className="absolute bottom-6 left-6">
                            <p className="text-white font-bold tracking-[0.2em] uppercase text-sm border-b-2 border-white pb-1">New Born</p>
                        </div>
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}

export default Category;