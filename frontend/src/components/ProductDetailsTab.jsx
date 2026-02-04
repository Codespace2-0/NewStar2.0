import { useState } from 'react';
import ProductReview from './ProductReview';
import FAQComponent from './Faq';

const ProductDetailsTabs = ({ProId}) => {
  console.log({ProId});
  const [activeTab, setActiveTab] = useState('description');

  return (
    <div className='mt-20'>
      {/* Tabs */}
      <div className='flex flex-row '>
        <div className='w-1/3 text-center'>
        <button
          className={`px-5 py-3 text-sm border-b-2  ${
            activeTab === 'description'
              ? 'border-black dark:border-gray-100 font-bold text-black dark:text-gray-100'
              : 'border-transparent text-gray-500 dark:text-gray-400 '
          }`}
          onClick={() => setActiveTab('description')}
        >
          Description
        </button>
        </div>

        <div className='w-1/3 text-center'>
        <button
          className={`px-5 py-3 text-sm border-b-2  ${
            activeTab === 'reviews'
              ? 'border-black dark:border-gray-100 font-bold text-black dark:text-gray-100'
              : 'border-transparent text-gray-500 dark:text-gray-400 ' 
          }`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews 
        </button>
        </div>

        <div className='w-1/3 text-center'>
        <button
          className={`px-5 py-3 text-sm border-b-2  ${
            activeTab === 'FAQ'
              ? 'border-black dark:border-gray-100 font-bold text-black dark:text-gray-100'
              : 'border-transparent text-gray-500 dark:text-gray-400 '
          }`}
          onClick={() => setActiveTab('FAQ')}
        >
          FAQs
        </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className='flex flex-col gap-4   py-6 text-sm text-gray-600 dark:text-gray-300'>
        {activeTab === 'description' && (
          <>
            <p>
              An e-commerce website is an online platform that facilitates the
              buying and selling of products or services over the internet. It
              serves as a virtual marketplace where businesses and individuals
              can showcase their products, interact with customers, and conduct
              transactions without the need for a physical presence.
            </p>
            <p>
              E-commerce websites typically display products or services along
              with detailed descriptions, images, prices, and any available
              variations (e.g., sizes, colors). Each product usually has its own
              dedicated page with relevant information.
            </p>
          </>
        )}

        {activeTab === 'reviews' && (
          <div className='lg:px-[6vw]'> 
            <ProductReview ProductId={ProId}/>
          </div>

        )}

          {activeTab === 'FAQ' && (
          <>
            <FAQComponent/>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductDetailsTabs;
