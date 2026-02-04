import { useEffect, useState } from 'react';
import { assets } from '../assets/assets';

const policies = [
  {
    img: assets.exchange_icon,
    title: 'Easy Exchange Policy',
    desc: 'We offer hassle free exchange policy',
  },
  {
    img: assets.quality_icon,
    title: '7 Days Return Policy',
    desc: 'We provide 7 days free return policy',
  },
  {
    img: assets.support_img,
    title: 'Best customer support',
    desc: 'We provide 24/7 customer support',
  },
];

const OurPolicy = () => {
  const [items, setItems] = useState(policies);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden py-20">
      <div className="flex justify-center">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-32 transition-all duration-700 ease-in-out">
          {items.map((item, index) => (
            <div
              key={index}
              className="w-[80%] sm:w-56 md:w-64 text-center flex-shrink-0 transition-transform duration-700 ease-in-out"
            >
              <img className="w-12 m-auto mb-5" src={item.img} alt={item.title} />
              <p className="font-semibold text-sm md:text-base dark:text-gray-200">{item.title}</p>
              <p className="text-gray-400 text-xs md:text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurPolicy;
