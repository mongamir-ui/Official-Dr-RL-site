'use client';

export default function CTA() {
  return (
    <section className="py-20 sm:py-28 gradient-cta relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-[#265a9e]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#1e3d70]/30 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center relative z-10 section-reveal">
        <h2 className="font-serenata text-white mb-6 text-3xl sm:text-4xl lg:text-5xl">
          Take Control of Your Urological Health
        </h2>
        <p className="text-blue-200 text-lg mb-12">
          Book a consultation with Dr Lebelo today.
        </p>
        <a
          href="tel:0393150044"
          className="inline-block px-12 py-4 rounded-full bg-white text-[#162d55] font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-200"
        >
          Book Appointment
        </a>
      </div>
    </section>
  );
}
