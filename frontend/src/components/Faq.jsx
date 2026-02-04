import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    question: "How long does shipping take?",
    answer: "Standard shipping takes 3–7 business days. Express shipping is also available at checkout.",
  },
  {
    question: "What is your return policy?",
    answer: "We accept returns within 14 days of delivery. Items must be unused and in their original packaging.",
  },
  {
    question: "How do I choose the right size?",
    answer: "Refer to our size guide on the product page. If you're between sizes, we recommend sizing up.",
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we offer worldwide shipping. Shipping fees and delivery times vary based on location.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept Visa, MasterCard, PayPal, Apple Pay, and Google Pay.",
  },
];

const FAQComponent = () => {
  const [openStates, setOpenStates] = useState(Array(faqData.length).fill(false));

  const toggleIndex = (index) => {
    const updatedStates = [...openStates];
    updatedStates[index] = !updatedStates[index];
    setOpenStates(updatedStates);
  };

  return (
    <div className="w-[80%] mx-auto px-4 py-8 ">
      <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 gap-x-24 items-start">
        {faqData.map((faq, index) => (
          <div key={index} className="flex flex-col border-2 border-[#85D375] rounded-2xl shadow-sm">
            <button
              onClick={() => toggleIndex(index)}
              className=" flex justify-between items-center px-6 py-4 text-left text-lg font-medium"
            >
              <span>{faq.question}</span>
              {openStates[index] ? <ChevronUp /> : <ChevronDown />}
            </button>
            {openStates[index] && (
              <div className="px-6 pb-4 text-gray-600 transition-all duration-200 ease-in-out dark:text-gray-400">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQComponent;
