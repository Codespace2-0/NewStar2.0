import { useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const images = [
    assets.hero_img1,
    assets.hero_img2,
    assets.hero_img3,
    assets.hero_img4,
];

const Hero = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className='relative   sm:mt-20 w-full h-[550px] sm:h-[400px] md:h-[500px] lg:h-[400px]flex items-center justify-start text-white '>
            {/* Background Image */}
            <div 
                className='absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-1000  '
                style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
            ></div>

            {/* Overlay */}
            <div className='absolute inset-0 bg-black bg-opacity-40'></div>

            {/* Text Content */}
            <div className='relative z-10 max-w-[60%] sm:max-w-[50%] md:max-w-[40%] lg:max-w-[34%] ml-6 sm:ml-12 text-left pt-40 md:pt-10 sm:pt-10 lg:pt-10 '>
                <div className='flex items-center gap-2'>
                    <p className='changa-one-regular font-bold   text-black  md:text-5xl text-4xl lg:py-4'>ADORABLE OUTFITS FOR YOUR LITTLE ONES</p>
                </div>
                <h1 className='salsa-regular  lg:text-[14px] sm:text-[12px] text-[10px] leading-relaxed max-w-[70%] py-7 sm:py-7'>Dress Your Kids in the Cutest Comfiest Outfits Made from Soft ,High Quality Fabrics.Our Collection Blends Style,Comfort and Safety to Keep Your Little Ones Happy </h1>
                <div className='flex items-center gap-2 lg:py-3'>
                    <Link to="/collection">
                        <button className="flex items-center gap-2 lg:px-7 px-6 py-1 rounded-full border border-[#5FBD4C] hover:border-white text-white font-semibold text-[10px] sm:text-[12px] md:text-[10px] lg:text-[14px] bg-[#5FBD4C] hover:bg-[white] hover:text-black transition ">
                            SHOP NOW
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Hero;

