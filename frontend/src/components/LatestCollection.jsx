import { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext';
import ProductItem from './ProductItem';
import { Link } from "react-router-dom";

const LatestCollection = () => {

    const [latestProducts, setLatestProducts] = useState([])
    const { products } = useContext(ShopContext)

    useEffect(() => {

        if (products.length > 0) {
            setLatestProducts(products.slice(0, 5))
        }

    }, [products])

    return (
        <div className='my-10 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]'>
            <div className='text-center py-8 text-3xl'>
                <Title text1={"NEW ARRIVALS"}/>
            </div>

            {/* Rendering Products */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                {
                    latestProducts.map((item, index) => (
                        <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} rating={4} numReviews={item.numOfReveiw}/>
                    ))
                }
            </div>

            <div className="flex justify-center my-6">
            <Link to="/collection"className="border-2 border-green-400 text-black-500 dark:text-gray-300 px-6 py-1 rounded-full text-lg font-semibold transition duration-300 hover:bg-green-500 hover:text-white dark:hover:text-black">
                View All
            </Link>
    </div>

        </div>
    )
}

export default LatestCollection
