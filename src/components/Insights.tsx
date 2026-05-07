'use client';

import { ArrowRight } from 'lucide-react';

const articles = [
  {
    image: 'https://cdn.chat2db-ai.com/app/avatar/custom/fe960b71-a123-4765-9c0d-b1c90e1c0c38_unknown.jpg',
    title: 'Early Signs of Prostate Issues Every Man Should Know',
    category: 'Article',
  },
  {
    image: 'https://cdn.chat2db-ai.com/app/avatar/custom/76728c52-ed5a-49e7-9c65-78476eff3757_unknown.jpg',
    title: 'Kidney Stones: Causes, Prevention, and Treatment',
    category: 'Article',
  },
  {
    image: 'https://cdn.chat2db-ai.com/app/avatar/custom/a92f287e-fbff-45ae-9e8a-3935109d1395_unknown.webp',
    title: 'Male Fertility: When to Seek Specialist Care',
    category: 'Article',
  },
];

export default function Insights() {
  return (
    <section id="insights" className="py-20 sm:py-28 bg-gray-50 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-l from-blue-100/30 to-transparent rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 section-reveal">
          <span className="text-[#162d55] text-sm uppercase tracking-widest font-semibold mb-4 block">
            Insights
          </span>
          <h2 className="font-serenata text-gray-900 leading-tight mb-5 text-3xl sm:text-4xl lg:text-5xl">
            Insights and Patient Education
          </h2>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            Stay informed about urological health and latest treatment options
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 stagger-reveal">
          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group relative"
            >
              {/* Image Area */}
              <div className="h-56 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-8">
                <span className="inline-block px-3 py-1 bg-blue-50 text-[#162d55] text-xs font-semibold rounded-full mb-5">
                  {article.category}
                </span>
                <h3 className="font-serenata text-gray-900 text-xl font-semibold mb-5 leading-snug">
                  {article.title}
                </h3>
                <a
                  href="#"
                  className="text-[#162d55] text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all duration-200"
                >
                  Read Insight
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
