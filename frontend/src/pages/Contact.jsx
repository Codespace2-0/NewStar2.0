import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";
import { motion } from "framer-motion";

const Contact = () => {
  const brandBlue = "#003366";

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] pt-10">
      {/* --- Page Header --- */}
      <div className="text-center text-3xl pt-12">
        <Title text1={"GET IN"} text2={"TOUCH"} />
      </div>

      <div className="my-16 flex flex-col justify-center md:flex-row gap-16 mb-32 items-center">
        {/* Visual Side with Professional Shadow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full md:max-w-[550px]"
        >
          <img
            className="w-full rounded-sm shadow-2xl shadow-gray-200"
            src={assets.contact_img}
            alt="New Star Boutique"
          />
        </motion.div>

        {/* Information Side */}
        <div className="flex flex-col justify-center items-start gap-8 md:w-1/2">
          {/* Store Section */}
          <div className="space-y-4">
            <p
              className="font-bold text-xs tracking-[0.3em] uppercase"
              style={{ color: brandBlue }}
            >
              Our Boutique
            </p>
            <p className="text-gray-500 leading-relaxed text-sm md:text-base">
              No 123/C, Main Street <br />
              Malwana, Sri Lanka
            </p>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Tel: +94 11 2456 789</p>
              <p className="text-gray-500 text-sm">
                Email: concierge@newstar.com
              </p>
            </div>
          </div>

          {/* Careers Section - Stylized for Boutique feel */}
          <div className="space-y-4 pt-6 border-t border-gray-100 w-full">
            <p
              className="font-bold text-xs tracking-[0.3em] uppercase"
              style={{ color: brandBlue }}
            >
              Join the Journey
            </p>
            <p className="text-gray-500 text-sm italic font-serif">
              We are always looking for creative stars to join our growing team.
            </p>

            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor: "#003366",
                color: "#fff",
              }}
              whileTap={{ scale: 0.95 }}
              className="border border-[#003366] px-10 py-4 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300"
              style={{ color: brandBlue }}
            >
              Explore Opportunities
            </motion.button>
          </div>

          {/* Customer Care Note */}
          <div
            className="bg-[#F2EDE4] p-6 w-full rounded-sm border-l-4"
            style={{ borderColor: brandBlue }}
          >
            <p className="text-[11px] font-medium leading-relaxed text-gray-700 uppercase tracking-widest">
              Our concierge team is available Monday to Friday <br /> 9:00 AM —
              6:00 PM
            </p>
          </div>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default Contact;
