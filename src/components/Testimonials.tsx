'use client';

import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    initial: 'P',
    quote: 'From the first consultation, Dr Lebelo made me feel heard and fully informed about my condition. The treatment plan was clear, and I felt confident throughout the entire process.',
  },
  {
    initial: 'M',
    quote: 'Dr Lebelo explained every step of my treatment in plain language. I never felt rushed, and all my questions were answered patiently. Highly recommend for anyone seeking urology care.',
  },
  {
    initial: 'T',
    quote: 'Professional, thorough, and genuinely compassionate. The office staff were helpful and the process was smooth from booking to follow-up. Exceptional care all around.',
  },
  {
    initial: 'S',
    quote: 'After years of dealing with a difficult condition, I finally feel like I have a specialist who truly understands. Dr Lebelo is knowledgeable and takes time to listen.',
  },
];

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const posRef = useRef(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    const animate = () => {
      if (trackRef.current) {
        posRef.current -= 0.5;
        const scrollWidth = trackRef.current.scrollWidth;
        const halfWidth = scrollWidth / 2;

        if (Math.abs(posRef.current) >= halfWidth) {
          posRef.current = 0;
        }

        trackRef.current.style.transform = `translateX(${posRef.current}px)`;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    if (!isPaused) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused]);

  const allTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-50/50 to-transparent rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 section-reveal">
          <span className="text-[#162d55] text-sm uppercase tracking-widest font-semibold mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serenata text-gray-900 leading-tight mb-5 text-3xl sm:text-4xl lg:text-5xl">
            Patient Testimonials
          </h2>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            Hear from our patients about their experience with Dr Lebelo
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-8 will-change-transform"
              style={{ width: 'max-content' }}
            >
              {allTestimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-[380px] flex-shrink-0 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-100 shadow-md relative overflow-hidden"
                >
                  {/* Decorative gradient */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/10 rounded-full blur-2xl" />

                  <span className="absolute top-5 left-7 text-6xl text-blue-200 font-serif leading-none select-none">
                    "
                  </span>
                  <p className="text-gray-700 text-base italic font-light leading-relaxed pt-8 pb-6 relative z-10">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#162d55] to-[#1e3d70] text-white flex items-center justify-center text-sm font-semibold">
                      {testimonial.initial}
                    </div>
                    <span className="text-gray-500 text-sm">Patient</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
