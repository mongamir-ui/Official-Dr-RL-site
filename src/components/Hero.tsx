'use client';

import { MapPin, Clock, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://cdn.chat2db-ai.com/app/avatar/custom/cbeaab53-0f26-42d9-9a96-0e08ac9176ec_unknown.jpg')`,
        }}
      />

      {/* Color Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(11, 30, 58, 0.88) 0%, rgba(22, 45, 85, 0.72) 50%, rgba(22, 45, 85, 0.25) 100%)',
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-28 sm:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="animate-fade-in-up text-center lg:text-left">
            <h1 className="font-serenata text-white leading-tight mb-5 sm:mb-6 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
              Listening, Diagnosing, and Treating with Precision and Care
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed max-w-lg mb-6 sm:mb-8">
              Specialist urology services in Margate and Kokstad, focused on patient-centered care and long-term health outcomes.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10">
              <a
                href="#contact"
                className="px-6 sm:px-7 py-3 rounded-full bg-white text-[#162d55] font-semibold text-sm sm:text-base shadow-lg hover:bg-blue-50 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                Book Appointment
              </a>
              <a
                href="tel:0393150044"
                className="px-6 sm:px-7 py-3 rounded-full border-2 border-white/70 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-all duration-200"
              >
                Call 039 315 0044
              </a>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-8 text-blue-100 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={16} strokeWidth={1.5} />
                <span>Margate & Kokstad, KwaZulu-Natal</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} strokeWidth={1.5} />
                <span>Mon-Fri: 8AM-4PM</span>
              </div>
            </div>
          </div>

          {/* Right Column - Doctor Portrait Card */}
          <div className="animate-fade-in flex justify-center lg:justify-end mt-8 lg:mt-0" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <div className="w-56 h-72 sm:w-64 sm:h-80 md:w-72 md:h-88 lg:w-80 lg:h-96 rounded-2xl shadow-2xl overflow-hidden">
                <img
                  src="https://cdn.chat2db-ai.com/app/avatar/custom/9c202f16-cf20-47ca-aaa8-21e203052efd_unknown.png"
                  alt="Dr Rethabile Lebohang Lebelo"
                  className="w-full h-full object-cover object-center"
                  style={{ transform: 'scaleX(-1)' }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0c1f40]/90 via-[#162d55]/55 to-transparent p-4 sm:p-6 py-4 sm:py-5">
                  <h3 className="font-serenata text-white font-semibold text-lg sm:text-2xl">
                    Dr RL Lebelo
                  </h3>
                  <p className="text-blue-100 text-xs sm:text-sm">Specialist Urologist</p>
                  <p className="text-blue-200 text-xs mt-1 sm:mt-2">
                    MBChB (MEDUNSA) · FC Urol SA · MMed Urology
                  </p>
                </div>
              </div>
              {/* Decorative Blurs */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 lg:w-32 lg:h-32 bg-blue-400/20 rounded-full blur-2xl" />
              <div className="absolute -top-4 -left-4 w-16 h-16 lg:w-24 lg:h-24 bg-blue-300/20 rounded-full blur-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ChevronDown className="w-6 h-6 text-white/60 animate-bounce" />
      </div>
    </section>
  );
}
