import { assets } from '../assets/assets'
import { motion } from 'framer-motion'

const OurPolicy = () => {
  const brandBlue = "#003366";

  return (
    <section className='bg-[#FDFBF7] py-24 px-4 sm:px-[5vw]'>
      <div className='max-w-6xl mx-auto flex flex-col sm:flex-row justify-around gap-16 sm:gap-8 text-center'>

        {/* --- Exchange Policy --- */}
        <motion.div 
          whileHover={{ y: -5 }}
          className='flex-1 flex flex-col items-center group'
        >
          <div className='w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-all duration-300'>
            <img className='w-8 opacity-80' src={assets.exchange_icon} alt="Exchange" />
          </div>
          <p className='font-bold text-[11px] tracking-[0.2em] uppercase mb-2' style={{ color: brandBlue }}>
            Seamless Exchange
          </p>
          <p className='text-gray-500 text-xs leading-relaxed max-w-[200px]'>
            We offer a hassle-free exchange process for all our little stars.
          </p>
        </motion.div>

        {/* --- Return Policy --- */}
        <motion.div 
          whileHover={{ y: -5 }}
          className='flex-1 flex flex-col items-center group'
        >
          <div className='w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-all duration-300'>
            <img className='w-8 opacity-80' src={assets.quality_icon} alt="Return" />
          </div>
          <p className='font-bold text-[11px] tracking-[0.2em] uppercase mb-2' style={{ color: brandBlue }}>
            7-Day Returns
          </p>
          <p className='text-gray-500 text-xs leading-relaxed max-w-[200px]'>
            Changed your mind? Return your items within 7 days, no questions asked.
          </p>
        </motion.div>

        {/* --- Customer Support --- */}
        <motion.div 
          whileHover={{ y: -5 }}
          className='flex-1 flex flex-col items-center group'
        >
          <div className='w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-all duration-300'>
            <img className='w-8 opacity-80' src={assets.support_img} alt="Support" />
          </div>
          <p className='font-bold text-[11px] tracking-[0.2em] uppercase mb-2' style={{ color: brandBlue }}>
            Concierge Support
          </p>
          <p className='text-gray-500 text-xs leading-relaxed max-w-[200px]'>
            Our dedicated team is here to assist you every step of the way.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default OurPolicy