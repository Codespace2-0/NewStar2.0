import React from 'react'

const Title = ({ text1, text2 }) => {
  return (
    <div className='inline-flex gap-3 items-center mb-6'>
      <div className='flex flex-col sm:flex-row items-center gap-2'>
        {/* The first part: Light and Elegant */}
        <p className='text-gray-400 font-light tracking-[0.2em] uppercase text-sm sm:text-base'>
          {text1}
        </p>
        
        {/* The second part: Bold Maisonette Blue */}
        <p className='text-[#003366] font-bold tracking-[0.1em] uppercase text-sm sm:text-base'>
          {text2}
        </p>
      </div>

      {/* A stylish "Smart Line" that adds a high-end feel */}
      <div className='w-10 sm:w-20 h-[1.5px] bg-[#003366] opacity-30'></div>
    </div>
  )
}

export default Title