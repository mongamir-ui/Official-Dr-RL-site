'use client';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0d2d52] to-[#162d55] py-12 text-blue-300 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#265a9e]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#1e3d70]/20 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          {/* Brand */}
          <div>
            <p className="text-white text-base font-semibold tracking-wide">
              Dr Lebelo Urology
            </p>
          </div>

          {/* Contact Info */}
          <div className="text-blue-400 text-sm leading-relaxed">
            Suite No. 11, Nansen Rd, Margate, KZN &nbsp;&middot;&nbsp; Netcare Kokstad Hospital, Kokstad &nbsp;&middot;&nbsp; Tel: 039 315 0044
          </div>

          {/* Copyright */}
          <div className="text-blue-500 text-sm">
            &copy; 2024 Dr Lebelo Urology. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
