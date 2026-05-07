'use client';

const steps = [
  { number: 1, label: 'Consultation' },
  { number: 2, label: 'Assessment & Diagnosis' },
  { number: 3, label: 'Treatment Plan' },
  { number: 4, label: 'Procedure' },
  { number: 5, label: 'Follow-Up Care' },
];

export default function PatientJourney() {
  return (
    <section id="patient-care" className="py-20 sm:py-28 bg-gray-50 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-gradient-to-r from-blue-100/40 to-transparent rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 section-reveal">
          <span className="text-[#162d55] text-sm uppercase tracking-widest font-semibold mb-4 block">
            Patient Journey
          </span>
          <h2 className="font-serenata text-gray-900 leading-tight mb-5 text-3xl sm:text-4xl lg:text-5xl">
            A Clear, Guided Patient Journey
          </h2>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            From your first consultation to ongoing care, we ensure a smooth and supportive experience
          </p>
        </div>

        {/* Steps */}
        <div className="relative stagger-reveal">
          {/* Connecting Line - Desktop */}
          <div className="hidden md:block absolute top-10 left-[8%] right-[8%] h-0.5 bg-gradient-to-r from-[#162d55] via-[#1e3d70] to-[#162d55]" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col items-center text-center px-4"
              >
                <div className="process-step w-20 h-20 rounded-full bg-gradient-to-br from-[#162d55] to-[#1e3d70] text-white font-bold text-2xl shadow-lg flex items-center justify-center mb-5 hover:scale-110 hover:shadow-xl transition-all duration-300 cursor-pointer group relative overflow-hidden">
                  {/* Inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">{step.number}</span>
                </div>
                <p className="text-gray-700 text-sm font-medium leading-snug max-w-[140px]">
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
