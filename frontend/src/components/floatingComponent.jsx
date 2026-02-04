import { useEffect, useState } from 'react';
import axios from 'axios';

const FloatingProductShowcase = () => {
  const [topwear, setTopwear] = useState(null);
  const [bottomwear, setBottomwear] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:5000/api/product/random');
        setTopwear(res.data.topwear);
        setBottomwear(res.data.bottomwear);
        setError('');
      } catch (err) {
        console.error(err);
        setError('Failed to load products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
        <div className="bg-red-500 text-white p-4 rounded shadow">{error}</div>
      </div>
    );
  }

  return (
    <div className="fixed top-1/2 left-1/2 z-50 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-6 w-[90vw] max-w-2xl flex flex-col md:flex-row items-center gap-12 ">
      {/* Images on the left */}
      <div className="flex flex-col items-center gap-4">
        {topwear && (
          <img
            src={topwear.image[0]}
            alt={topwear.description || 'Topwear'}
            className="w-40 h-40 object-cover rounded-xl"
          />
        )}
        {bottomwear && (
          <img
            src={bottomwear.image[0]}
            alt={bottomwear.description || 'Bottomwear'}
            className="w-40 h-40 object-cover rounded-xl"
          />
        )}
      </div>

      {/* Caption on the right */}
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Today's Style Pick</h2>
        <p className="text-gray-600 text-md md:text-lg">
          <p>{topwear?.description && <span className="font-medium">Topwear: {topwear.description}</span>}</p>
          <br />
          <p>{bottomwear?.description && <span className="font-medium">Bottomwear: {bottomwear.description}</span>}</p>
        </p>
      </div>
    </div>
  );
};

export default FloatingProductShowcase;
