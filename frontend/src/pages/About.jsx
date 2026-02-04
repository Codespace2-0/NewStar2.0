import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div className='my-20 '>

      <div className='pt-12 text-3xl text-center border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16 mx-[100px]'>
        <img className='w-full md:max-w-[450px] rounded-xl border-[4px] border-[#A8FFAB] dark:border-[#4e8351]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 text-gray-600 md:w-2/4 dark:text-gray-400'>
          <p>Little outfits were born out of a passion for comfort and a desire to bring joy to dressing up little ones. Our journey began with a simple idea: to create a space where parents can easily discover, explore, and shop for adorable and quality clothing from the comfort of their homes.</p>
          <p>Since our beginning, we've focused on curating a charming selection of baby and kidswear that blends style, softness, and practicality. From playful everyday essentials to sweet occasion pieces, our collection is thoughtfully sourced from trusted makers who prioritize comfort and craftsmanship.</p>
          <b className='text-2xl text-gray-800 dark:text-gray-200'>Our Mission</b>
          <p>Our mission is to make dressing your little ones a delightful experience filled with ease and confidence. We’re committed to offering a seamless shopping journey — from browsing and selecting to fast delivery — so parents can focus on what matters most: cherishing every little moment.

</p>
        </div>
      </div>

      <div className='text-2xl pt-4  mx-[100px]'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20 mx-[100px]'>
        <div className='flex flex-col gap-5 px-10 py-8 md:px-16 sm:py-20'>
          <b className='text-xl dark:text-gray-200'>Quality Assurance:</b>
          <p className='text-gray-600 dark:text-gray-400'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
        </div>
        <div className='flex flex-col gap-5 px-10 py-8 md:px-16 sm:py-20'>
          <b className='text-xl dark:text-gray-200'>Convenience: </b>
          <p className='text-gray-600 dark:text-gray-400'>With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
        </div>
        <div className='flex flex-col gap-5 px-10 py-8 md:px-16 sm:py-20'>
          <b className='text-xl dark:text-gray-200'>Exceptional Customer Service:</b>
          <p className='text-gray-600 dark:text-gray-400'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>

      <NewsletterBox />

    </div>
  )
}

export default About
