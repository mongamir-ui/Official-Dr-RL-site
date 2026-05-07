'use client';

import { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://formspree.io/f/xgodlwkv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          phone: formState.phone,
          email: formState.email,
          message: formState.message,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormState({ name: '', phone: '', email: '', message: '' });
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-gray-50 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-100/40 to-transparent rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 section-reveal">
          <span className="text-[#162d55] text-sm uppercase tracking-widest font-semibold mb-4 block">
            Contact
          </span>
          <h2 className="font-serenata text-gray-900 leading-tight mb-5 text-3xl sm:text-4xl lg:text-5xl">
            Contact the Practice
          </h2>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            Reach out to schedule an appointment or ask any questions
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Contact Info & Map */}
          <div className="section-reveal">
            <div className="space-y-8 mb-10">
              {/* Margate Location */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#162d55] to-[#1e3d70] text-white flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MapPin size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-2">
                    Margate Practice
                  </p>
                  <p className="text-gray-800 font-medium leading-relaxed">
                    Suite No. 11, Nansen Rd, Margate, 4275
                    <br />
                    KwaZulu-Natal, South Africa
                  </p>
                </div>
              </div>

              {/* Kokstad Location */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#162d55] to-[#1e3d70] text-white flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MapPin size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-2">
                    Kokstad Practice
                  </p>
                  <p className="text-gray-800 font-medium leading-relaxed">
                    Netcare Kokstad Hospital (Sessional Rooms)
                    <br />
                    51 Barker Street, Kokstad, 4700
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#162d55] to-[#1e3d70] text-white flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Phone size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-2">
                    Phone
                  </p>
                  <a
                    href="tel:0393150044"
                    className="text-gray-800 font-semibold text-lg hover:text-[#162d55] transition-colors"
                  >
                    039 315 0044
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#162d55] to-[#1e3d70] text-white flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Clock size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-2">
                    Hours
                  </p>
                  <p className="text-gray-800 font-medium leading-relaxed">
                    Mon - Fri: 8AM - 4PM
                    <br />
                    Sat - Sun: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3467.1234567890!2d30.123456!3d-30.987654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDU5JzE2LjYiUyAzMMKwMDcnMjguNCJF!5e0!3m2!1sen!2sza!4v1234567890"
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dr Lebelo Urology Location"
              />
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="section-reveal">
            <div className="bg-white rounded-2xl p-10 shadow-lg border border-gray-100 relative overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-50/50 to-transparent rounded-full blur-2xl" />

              <div className="relative z-10">
                <h3 className="font-serenata text-gray-900 text-2xl font-semibold mb-8">
                  Send an Enquiry
                </h3>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h4 className="font-serenata text-gray-900 text-xl font-semibold mb-2">
                      Thank You!
                    </h4>
                    <p className="text-gray-500">
                      Your enquiry has been sent successfully. We will get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-gray-800 text-sm focus:ring-2 focus:ring-[#162d55]/30 focus:border-[#162d55] transition-all outline-none"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block"
                        >
                          Phone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formState.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-gray-800 text-sm focus:ring-2 focus:ring-[#162d55]/30 focus:border-[#162d55] transition-all outline-none"
                          placeholder="Your phone number"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-gray-800 text-sm focus:ring-2 focus:ring-[#162d55]/30 focus:border-[#162d55] transition-all outline-none"
                        placeholder="Your email address"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-gray-800 text-sm focus:ring-2 focus:ring-[#162d55]/30 focus:border-[#162d55] transition-all outline-none resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    {error && (
                      <p className="text-red-500 text-sm">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-[#162d55] to-[#1e3d70] text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin h-5 w-5"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Submit Enquiry
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
