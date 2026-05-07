'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#practice', label: 'The Practice' },
  { href: '#services', label: 'Services' },
  { href: '#patient-care', label: 'Patient Care' },
  { href: '#insights', label: 'Insights' },
  { href: '#contact', label: 'Contact' },
];

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-md transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Brand */}
        <div className="flex flex-col">
          <span className="font-playfair font-bold uppercase tracking-widest leading-tight text-[#162d55] text-base sm:text-lg lg:text-xl">
            Dr Lebelo Urology
          </span>
          <span className="hidden sm:block text-[9px] uppercase tracking-widest font-medium leading-tight text-[#162d55]/70">
            MBChB (MEDUNSA), FC UROL (SA), MMed (WSU)
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm font-medium text-gray-700 hover:text-[#162d55] transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-[#162d55] to-[#1e3d70] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-md text-[#162d55] transition-colors duration-300"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-6 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="text-gray-700 font-medium py-1 hover:text-[#162d55] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-2 py-2.5 text-center rounded-full text-sm font-semibold bg-gradient-to-r from-[#162d55] to-[#1e3d70] text-white hover:shadow-md transition-all"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
