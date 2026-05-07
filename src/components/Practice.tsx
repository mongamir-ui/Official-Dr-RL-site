'use client';

import { Shield } from 'lucide-react';

export default function Practice() {
  const qualifications = [
    { degree: 'MBChB', institution: 'MEDUNSA', year: '2007' },
    { degree: 'Internship', institution: 'Port Shepstone Regional Hospital', year: '2008' },
    { degree: 'Fellowship of the Colleges of Urology (FC Urol SA)', institution: '', year: '2021' },
    { degree: 'Master of Medicine (MMed Urology)', institution: '', year: '2021' },
    { degree: 'Microsurgery Certification', institution: '', year: '2023' },
  ];

  return (
    <section id="practice" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/30 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10 section-reveal">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text */}
          <div className="space-y-6">
            <span className="text-[#162d55] text-sm uppercase tracking-widest font-semibold">
              The Practice
            </span>
            <h2 className="font-serenata text-gray-900 leading-tight text-3xl sm:text-4xl lg:text-5xl">
              Medical Excellence in Urology Care
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Dr Rethabile Lebohang Lebelo is a highly qualified specialist urologist committed to providing comprehensive urological care. With extensive training and years of experience, Dr Lebelo offers expert diagnosis and treatment for a wide range of urological conditions, always prioritizing patient comfort and successful outcomes.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Care is delivered in a confidential, professional environment with modern diagnostic facilities. Both practice locations are equipped to provide thorough assessments and personalized treatment plans tailored to each patient's unique needs.
            </p>
          </div>

          {/* Right Column - Cards */}
          <div className="space-y-6">
            {/* Qualifications Card */}
            <div className="gradient-qual rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-400/10 rounded-full blur-xl" />

              <h3 className="font-serenata text-blue-100 text-2xl font-semibold mb-6 relative z-10">
                Qualifications
              </h3>
              <ul className="space-y-4 relative z-10">
                {qualifications.map((qual, index) => (
                  <li key={index} className="flex items-start gap-3 text-blue-50 text-sm">
                    <span className="w-2 h-2 bg-blue-300 rounded-full mt-1.5 flex-shrink-0" />
                    <span>
                      {qual.degree}
                      {qual.institution && ` — ${qual.institution}`}
                      {qual.year && ` (${qual.year})`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Registration Card */}
            <div className="gradient-reg rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl" />

              <h3 className="font-serenata text-blue-100 text-xl font-semibold mb-4 relative z-10">
                Registration
              </h3>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Shield size={24} className="text-blue-200" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-blue-100 text-sm font-medium">HPCSA Registration Number</p>
                  <p className="text-white font-semibold">MP 0683132</p>
                  <p className="text-blue-100 text-sm font-medium mt-2">Enterprise Registration Number</p>
                  <p className="text-white font-semibold">2018/585732/07</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
