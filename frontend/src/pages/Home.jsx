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
      <CustomerReview/>
      <OurPolicy />
      <NewsletterBox />
    </div>
  )
}

export default Home
