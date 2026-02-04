import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className=' bg-[#F0f0f0] dark:bg-[#04040e] px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] py-6 z-10 '>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr_1fr] gap-14 lg:text-left md:text-left sm:text-left text-center text-sm '>

        <div>
          {/*<img className='w-32 mb-5' src={assets.logo} alt="" />*/}

          <p className='w-full py-4 text-3xl text-gray-600 poppins-bold dark:text-gray-100'>Little <span className='text-[#85D375] dark:text-[#4e8351]'>Outfits</span></p>
          <p className='w-full text-gray-600 md:w-2/3 dark:text-gray-200'>No 123/C<br/> This Street ,<br/>Malwana<br/>Sri Lanka</p>
        </div>

        <div className='lg:py-6'>
          <p className='mb-5 text-xl font-medium dark:text-gray-200'>THE OUTLET</p>
          <ul className='flex flex-col gap-1 text-gray-600 dark:text-gray-400'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div className='lg:py-6'>
          <p className='mb-5 text-xl font-medium dark:text-gray-200'>CONTACT US</p>
          <ul className='flex flex-col gap-1 text-gray-600 dark:text-gray-400'>
            <li>Tel: (011) 123-45678</li>
            <li>Email: littleoutfits@gmail.com</li>
          </ul>
        </div>

        <div className='lg:py-6'>
          <p className='mb-5 text-xl font-medium dark:text-gray-200'>THE OUTLET</p>
          <ul className='flex flex-col gap-1 text-gray-600 dark:text-gray-400'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        
      </div>
      <p className='py-5 text-sm dark:text-gray-200'>LittleOutfits@2025 All Right Reserved.</p>
    </div>
  )
}

export default Footer
