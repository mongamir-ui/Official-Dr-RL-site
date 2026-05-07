'use client';

import { ShieldCheck, Cpu, Users, Lock } from 'lucide-react';

const trustPoints = [
  {
    icon: ShieldCheck,
    title: 'Experienced Specialist Care',
  },
  {
    icon: Cpu,
    title: 'Modern Diagnostic Techniques',
  },
  {
    icon: Users,
    title: 'Patient-Centered Approach',
  },
  {
    icon: Lock,
    title: 'Confidential and Professional',
  },
];

export default function Trust() {
  return (
    <section className="py-20 sm:py-28 gradient-trust relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-white/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 section-reveal">
          <span className="text-[#162d55] text-sm uppercase tracking-widest font-semibold mb-4 block">
            Why Choose Us
          </span>
          <h2 className="font-serenata text-gray-900 leading-tight mb-5 text-3xl sm:text-4xl lg:text-5xl">
            Why Patients Trust the Practice
          </h2>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            Dedicated to providing exceptional urological care with compassion and expertise
          </p>
        </div>

        {/* Trust Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 stagger-reveal">
          {trustPoints.map((point, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-md border border-blue-50/50 hover:scale-105 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-100/0 group-hover:from-blue-50/50 group-hover:to-blue-100/30 transition-all duration-300" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#dbeeff] to-[#bdd9f5] flex items-center justify-center mx-auto mb-6 text-[#162d55] group-hover:scale-110 transition-transform duration-300">
                  <point.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="font-serenata text-gray-900 text-lg font-semibold">
                  {point.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
