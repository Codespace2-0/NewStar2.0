import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'
import Category from '../components/Category'
import CustomerReview from '../components/CustomerReview'


const Home = () => {
  return (
    <div > 
      <Hero />
      <LatestCollection />
      <BestSeller />
      <Category/>
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[12vw]">
      <CustomerReview/>
      </div>
      <OurPolicy />
      <NewsletterBox />
    </div>
  )
}

export default Home
