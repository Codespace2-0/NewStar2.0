import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";
import { motion } from "framer-motion";

const About = () => {
  const brandBlue = "#003366";
  const maisonetteCream = "#F2EDE4";

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] pt-10">
      {/* --- Section 1: Brand Story --- */}
      <div className="text-3xl text-center py-12">
        <Title text1={"THE STORY OF"} text2={"NEW STAR"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 relative"
        >
          {/* Decorative background element for professional depth */}
          <div className="absolute -top-4 -left-4 w-full h-full bg-[#F2EDE4] rounded-sm -z-10"></div>
          <img
            className="w-full rounded-sm shadow-sm"
            src={assets.about_img}
            alt="About New Star"
          />
        </motion.div>

        <div className="flex flex-col justify-center gap-8 md:w-1/2 text-gray-600 leading-relaxed">
          <p className="text-lg font-serif italic" style={{ color: brandBlue }}>
            "Guiding your little ones with comfort and style."
          </p>
          <p>
            <span className="font-bold text-gray-800">New Star</span> was
            founded on a simple realization: children's clothing should be as
            extraordinary as the stars they reach for. Our journey began in
            Malwana, driven by a passion to merge premium durability with
            timeless elegance.
          </p>
          <p>
            We meticulously curate our collections, focusing on organic textures
            and thoughtful designs. Every piece at New Star is vetted for
            safety, comfort, and that "spark" of joy that makes childhood
            memories last forever.
          </p>

          <div className="pt-4 border-t border-gray-100">
            <h4
              className="text-xs font-bold tracking-[0.2em] uppercase mb-4"
              style={{ color: brandBlue }}
            >
              Our Philosophy
            </h4>
            <p>
              We empower parents with confidence, providing a seamless boutique
              experience from the first click to the final delivery. At New
              Star, your satisfaction is our northern light.
            </p>
          </div>
        </div>
      </div>

      {/* --- Section 2: Why Choose Us (Modified Layout) --- */}
      <div className="text-2xl py-12 text-center">
        <Title text1={"OUR"} text2={"COMMITMENT"} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 mb-24 border border-gray-100">
        {/* Quality Box */}
        <div className="p-12 md:p-16 flex flex-col gap-5 hover:bg-[#FDFBF7] transition-all duration-300 border-b md:border-b-0 md:border-r border-gray-100">
          <span className="text-2xl" style={{ color: brandBlue }}>
            01
          </span>
          <b
            className="tracking-widest uppercase text-xs"
            style={{ color: brandBlue }}
          >
            Quality Assurance
          </b>
          <p className="text-gray-500 text-sm leading-relaxed">
            We vet every thread and button to ensure our garments stand up to
            the adventures of childhood.
          </p>
        </div>

        {/* Convenience Box */}
        <div className="p-12 md:p-16 flex flex-col gap-5 hover:bg-[#FDFBF7] transition-all duration-300 border-b md:border-b-0 md:border-r border-gray-100">
          <span className="text-2xl" style={{ color: brandBlue }}>
            02
          </span>
          <b
            className="tracking-widest uppercase text-xs"
            style={{ color: brandBlue }}
          >
            Seamless Shopping
          </b>
          <p className="text-gray-500 text-sm leading-relaxed">
            Our interface is designed for busy parents, making discovery and
            checkout effortless and fast.
          </p>
        </div>

        {/* Service Box */}
        <div className="p-12 md:p-16 flex flex-col gap-5 hover:bg-[#FDFBF7] transition-all duration-300">
          <span className="text-2xl" style={{ color: brandBlue }}>
            03
          </span>
          <b
            className="tracking-widest uppercase text-xs"
            style={{ color: brandBlue }}
          >
            Boutique Support
          </b>
          <p className="text-gray-500 text-sm leading-relaxed">
            Our dedicated team provides personalized assistance, ensuring every
            order feels like a gift.
          </p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;
