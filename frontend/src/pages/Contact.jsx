import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div className='my-20'>

      <div className='text-center text-3xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-40 mb-28'>
        <img className='w-full md:max-w-[480px] rounded-xl border-[4px] border-[#A8FFAB] dark:border-[#4e8351] h-[400px]' src={assets.contact_img} alt="" />
        <div className='flex flex-col justify-center items-start '>
          <div className=' flex flex-col gap-3'>
          <p className=' font-bold text-xl dark:text-gray-200'>Our Store</p>
          <p className=' text-gray-500 dark:text-gray-400'>123 Walgama Road <br /> Karabugas Handiya, Gampaha, Sri Lanka</p>
          <p className=' text-gray-500 dark:text-gray-400'>Tel: (011) 123-45678 <br /> Email: littleoutfits@gmail.com</p>
          </div>

          <div className=' flex flex-col gap-1 py-6'>
          <p className=' font-bold text-xl dark:text-gray-200'>Jobs in Little Outfits</p>
          <p className=' text-gray-500 dark:text-gray-400'>Contact us for Working Opportunities</p>
          </div>
          <button className='border border-black rounded-3xl px-4 py-2 text-sm hover:bg-black hover:text-white dark:bg-white dark:hover:bg-black dark:hover:text-white transition-all duration-500'>Contact Us</button>
        </div>
      </div>

      <NewsletterBox />

    </div>
  )
}

export default Contact
