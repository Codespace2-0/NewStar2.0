import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const Category = () => {
    return (
      <section className="w-full py-6 md:py-12">
  {/* Container */}
  <div className="max-w-5xl mx-auto px-15 bg-[#0e0e18] dark:bg-[#F3F9FA] shadow-md rounded-xl p-8">
    {/* Title */}
    <h2 className="text-xl md:text-2xl font-bold text-center mb-6 text-gray-200 dark:text-black">BROWSE BY DRESS TYPE</h2>

    {/* Grid Layout */}
    <div className="grid grid-cols-5 grid-rows-2 gap-3 md:gap-4 h-80">
      
      {/* Night Wear - Smaller Image */}
      
      <div className="relative col-span-2 row-span-1 rounded-xl overflow-hidden shadow-md">
        {assets.hero_img && (
          <Link to='/Collection'>
          <img src={assets.night_wear} alt="Night Wear" className="w-full h-full object-cover hover:scale-110 transition ease-in-out" />
          </Link>
        )}
        <p className="absolute top-2 left-2 text-black font-bold bg-white px-2 py-1 rounded-md">Night Wear</p>
      </div>
      

      {/* Tshirts - Larger Image */}
      
      <div className="relative col-span-3 row-span-1 rounded-xl overflow-hidden shadow-md">
        {assets.hero_img1 && (
          <Link to='/Collection'>
          <img src={assets.tshirt_category} alt="Tshirts" className="w-full h-full object-cover hover:scale-110 transition ease-in-out" />
          </Link>
        )}
        <p className="absolute top-2 left-2 text-black font-bold bg-white px-2 py-1 rounded-md">Tshirts</p>
      </div>
      

      {/* Trousers - Larger Image */}
      
      <div className="relative col-span-3 row-span-1 rounded-xl overflow-hidden shadow-md">
        {assets.hero_img2 && (
          <Link to='/Collection'>
          <img src={assets.trousers_cat} alt="Trousers" className="w-full h-full object-cover hover:scale-110 transition ease-in-out" />
          </Link> 
        )}
        <p className="absolute top-2 left-2 text-black font-bold bg-white px-2 py-1 rounded-md">Trousers</p>
      </div>
      

      {/* New Born - Smaller Image */}
      <div className="relative col-span-2 row-span-1 rounded-xl overflow-hidden shadow-md">
        {assets.hero_img3 && (
          <Link to='/Collection'>
          <img src={assets.newborn_cat} alt="New Born" className="w-full h-full object-cover hover:scale-110 transition ease-in-out" />
          </Link>
        )}
        <p className="absolute top-2 left-2 text-black font-bold bg-white px-2 py-1 rounded-md">New Born</p>
      </div>
    </div>
  </div>
</section>


      
  )
}

export default Category