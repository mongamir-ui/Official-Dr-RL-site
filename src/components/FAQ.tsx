'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need a referral?',
    answer: 'While referrals are not always required, they can be helpful for insurance purposes and ensure your medical records are transferred. However, you can book an appointment directly if you prefer. We recommend checking with your medical aid provider regarding their referral requirements.',
  },
  {
    question: 'What happens during a consultation?',
    answer: 'Your first consultation will involve a thorough review of your medical history, discussion of your symptoms, and a physical examination where necessary. Dr Lebelo will explain your diagnosis and discuss potential treatment options with you in clear, understandable language.',
  },
  {
    question: 'Are treatments painful?',
    answer: 'Dr Lebelo prioritizes patient comfort throughout all procedures. Modern anesthesia and pain management techniques are used to minimize discomfort. We will discuss pain management options with you before any procedure so you know what to expect.',
  },
  {
    question: 'How soon can I get an appointment?',
    answer: 'We strive to accommodate patients as quickly as possible. Emergency cases are given priority, and we aim to schedule routine consultations within a few days. Please call our office to check current availability and discuss your specific needs.',
  },
  {
    question: 'Do you treat both men and women?',
    answer: 'Yes, Dr Lebelo provides urological care for both men and women. While some conditions are specific to men (such as prostate issues), many urological conditions affect all genders, including urinary tract infections, kidney stones, and bladder disorders.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-t from-blue-50/30 to-transparent rounded-full blur-3xl" />

      <div className="max-w-3xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 section-reveal">
          <span className="text-[#162d55] text-sm uppercase tracking-widest font-semibold mb-4 block">
            FAQ
          </span>
          <h2 className="font-serenata text-gray-900 leading-tight text-3xl sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 section-reveal">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden hover:border-[#162d55]/30 transition-colors duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-8 py-6 flex items-center justify-between gap-4 text-left"
              >
                <span
                  className={`font-medium text-base transition-colors duration-300 ${
                    openIndex === index ? 'text-[#162d55]' : 'text-gray-800'
                  }`}
                >
                  {faq.question}
                </span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-gradient-to-br from-[#162d55] to-[#1e3d70] text-white rotate-45'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="px-8 pb-6 text-gray-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
