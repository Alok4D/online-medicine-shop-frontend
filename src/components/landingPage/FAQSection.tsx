
"use client"
import React, { useState } from 'react';

const faqs = [
  {
    id: 1,
    question: "Is it okay to get my wound wet in the shower?",
    answer: "Getting your wound wet is a matter of concern when you have exposed bones, staples, or stitches. If you have been told to keep it dry by your doctor, it is advisable to cover your wound when taking a shower. You can use a plastic bag to keep the dry while you shower."
  },
  {
    id: 2,
    question: "Should I be concerned if an area of my skin shows a change in color?",
    answer: "Any sudden or unexplained change in skin color could be a sign of an underlying condition. It's always best to consult with a healthcare professional if you notice persistent changes in skin color, especially if accompanied by other symptoms like pain, swelling, or temperature changes."
  }
];

export const FAQSection = () => {
  const [openItems, setOpenItems] = useState<number[]>([1]);

  const toggleItem = (id: number) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1357px] mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Frequently asked questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.id} className="border-b border-gray-200 pb-4">
              <button
                onClick={() => toggleItem(faq.id)}
                className="w-full flex justify-between items-start text-left"
                aria-expanded={openItems.includes(faq.id)}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span className="font-medium text-gray-800 text-lg">
                  {faq.question}
                </span>
                <span className="text-gray-500 mt-1">
                  {openItems.includes(faq.id) ? '▲' : '▼'}
                </span>
              </button>

              {openItems.includes(faq.id) && (
                <div
                  id={`faq-answer-${faq.id}`}
                  className="mt-3 text-gray-600 leading-relaxed"
                  role="region"
                  aria-labelledby={`faq-question-${faq.id}`}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};