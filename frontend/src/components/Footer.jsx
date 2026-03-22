import { assets } from '../assets/assets'

const Footer = () => {
  const brandBlue = "#003366";
  const softCream = "#F2EDE4";

  return (
    <footer className='bg-[#FDFBF7] border-t border-gray-200 pt-16 pb-8 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]'>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-12 mb-16'>
        
        {/* --- Brand Column --- */}
        <div className='md:col-span-4 flex flex-col items-center md:items-start'>
          <p className='text-3xl font-bold tracking-tighter mb-4' style={{ color: brandBlue }}>
            New <span className='italic font-serif opacity-80'>Star</span>
          </p>
          <p className='text-gray-500 text-sm leading-relaxed mb-6 text-center md:text-left max-w-xs'>
            Crafting comfort for your little explorers. We believe in quality fabrics and timeless designs that let kids be kids.
          </p>
          <div className='flex gap-4'>
            {/* Social Placeholders with professional hover states */}
            {[1, 2, 3].map((_, i) => (
              <div key={i} className='w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-[#003366] hover:text-white transition-all text-gray-400'>
                <span className='text-[10px]'>●</span>
              </div>
            ))}
          </div>
        </div>

        {/* --- Links Column 1 --- */}
        <div className='md:col-span-2 text-center md:text-left'>
          <h4 className='text-[11px] font-bold tracking-[0.2em] mb-6 uppercase' style={{ color: brandBlue }}>The Outlet</h4>
          <ul className='flex flex-col gap-3 text-gray-500 text-[13px]'>
            <li className='hover:text-black cursor-pointer transition-colors'>New Arrivals</li>
            <li className='hover:text-black cursor-pointer transition-colors'>Best Sellers</li>
            <li className='hover:text-black cursor-pointer transition-colors'>Sale</li>
            <li className='hover:text-black cursor-pointer transition-colors'>Gift Cards</li>
          </ul>
        </div>

        {/* --- Links Column 2 --- */}
        <div className='md:col-span-2 text-center md:text-left'>
          <h4 className='text-[11px] font-bold tracking-[0.2em] mb-6 uppercase' style={{ color: brandBlue }}>Support</h4>
          <ul className='flex flex-col gap-3 text-gray-500 text-[13px]'>
            <li className='hover:text-black cursor-pointer transition-colors'>Contact Us</li>
            <li className='hover:text-black cursor-pointer transition-colors'>Shipping & Returns</li>
            <li className='hover:text-black cursor-pointer transition-colors'>Size Guide</li>
            <li className='hover:text-black cursor-pointer transition-colors'>FAQs</li>
          </ul>
        </div>

        {/* --- Newsletter / Smart Column --- */}
        <div className='md:col-span-4 bg-[#F2EDE4]/50 p-8 rounded-2xl'>
          <h4 className='text-[11px] font-bold tracking-[0.2em] mb-4 uppercase' style={{ color: brandBlue }}>Stay in the Loop</h4>
          <p className='text-xs text-gray-500 mb-4 leading-relaxed'>Join our community for exclusive early access to new drops and seasonal sales.</p>
          <div className='flex flex-col gap-2'>
            <input 
              type="email" 
              placeholder="ENTER EMAIL" 
              className='bg-white border border-gray-200 px-4 py-3 text-[10px] tracking-widest outline-none focus:border-[#003366]'
            />
            <button className='bg-[#003366] text-white py-3 text-[10px] font-bold tracking-[0.2em] hover:opacity-80 transition-all'>
              SUBSCRIBE
            </button>
          </div>
        </div>

      </div>

      {/* --- Bottom Bar --- */}
      <div className='border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4'>
        <p className='text-[10px] tracking-widest text-gray-400'>
          © 2026 LITTLE OUTFITS. ALL RIGHTS RESERVED.
        </p>
        <div className='flex gap-6 text-[10px] tracking-widest text-gray-400 uppercase'>
          <span className='hover:text-black cursor-pointer'>Privacy Policy</span>
          <span className='hover:text-black cursor-pointer'>Terms of Service</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer