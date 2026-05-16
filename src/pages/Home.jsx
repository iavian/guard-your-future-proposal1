import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FourPillars from '../components/home/FourPillars';
import WhyImportant from '../components/home/WhyImportant';
import CarrierLogos from '../components/home/CarrierLogos';
import Testimonials from '../components/home/Testimonials';
import ContactSection from '../components/home/ContactSection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FourPillars />
      <WhyImportant />
      <CarrierLogos />
      <Testimonials />
      <ContactSection />
    </div>
  );
}