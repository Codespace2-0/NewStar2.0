const NewsletterBox = () => {
  return (
    <div className=" bg-[#85D375] dark:bg-[#4e8351] py-7 rounded-3xl mx-5 sm:mx-20 md:mx-36 z-20 mb-20">
  <div className="w-full flex flex-col lg:flex-row justify-between items-center px-6 sm:px-20">
    {/* Text inside the green box */}
    <p className="text-white text-3xl font-bold text-left mb-4 sm:mb-0">
      STAY UPTO DATE ABOUT<br /> OUR LATEST OFFERS
    </p>

    {/* Form aligned to the right */}
    <form className="flex flex-col lg:flex-row items-center gap-3 w-full sm:w-auto">
      <input
        className="w-3/4 my-2 sm:w-64 sm:my-4 outline-none py-1 px-4 rounded-3xl mb-3 sm:mb-0 md:w-full md:my-2"
        type="text"
        placeholder="Enter your email address"
        required
      />
      <button
        className="bg-black text-white text-xs px-6 py-2 rounded-3xl w-3/4 sm:w-64"
        type="submit"
      >
        SUBSCRIBE
      </button>
    </form>
  </div>
</div>



  )
}

export default NewsletterBox
