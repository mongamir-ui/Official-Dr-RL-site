'use client';

import { Heart, FlaskConical, ClipboardList, AlertTriangle } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: "Men's Health",
    items: ['Erectile dysfunction', 'Male infertility', 'Prostate conditions'],
  },
  {
    icon: FlaskConical,
    title: 'General Urology',
    items: ['Urinary tract infections', 'Incontinence', 'Bladder disorders'],
  },
  {
    icon: ClipboardList,
    title: 'Procedures',
    items: ['Vasectomy and reversals', 'Circumcision (neonates to adults)', 'Kidney stone treatment'],
  },
  {
    icon: AlertTriangle,
    title: 'Oncology',
    items: ['Prostate cancer', 'Bladder cancer', 'Kidney cancer'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 gradient-services relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#265a9e]/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#1e3d70]/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 section-reveal">
          <span className="text-blue-300 text-sm uppercase tracking-widest mb-4 block">
            Specialist Services
          </span>
          <h2 className="font-serenata text-white mb-5 text-3xl sm:text-4xl lg:text-5xl">
            Comprehensive Urology Care
          </h2>
          <p className="text-blue-200 text-lg max-w-lg mx-auto">
            Expert care for all urological conditions with personalized treatment plans
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 stagger-reveal">
          {services.map((service, index) => (
            <div
              key={index}
              className="frosted-glass rounded-2xl p-8 hover:bg-white/15 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center mb-6 text-blue-200 group-hover:scale-110 transition-transform duration-300">
                  <service.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="font-serenata text-white text-xl font-semibold mb-4">
                  {service.title}
                </h3>
                <ul className="space-y-3">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-blue-100 text-sm flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-blue-300 rounded-full mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
