'use client';

import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Practice from '@/components/Practice';
import Services from '@/components/Services';
import PatientJourney from '@/components/PatientJourney';
import Trust from '@/components/Trust';
import Testimonials from '@/components/Testimonials';
import Insights from '@/components/Insights';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import ScrollAnimation from '@/components/ScrollAnimation';

export default function Home() {
  return (
    <>
      <ScrollAnimation />
      <Navigation />
      <main>
        <Hero />
        <Practice />
        <Services />
        <PatientJourney />
        <Trust />
        <Testimonials />
        <Insights />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
