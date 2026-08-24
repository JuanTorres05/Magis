import React from 'react';
import { About } from '../components/About';
import { Testimonials } from '../components/Testimonials';

export const AboutPage = () => {
  return (
    <div className="pt-24 min-h-screen bg-cream-100">
      <About />
      <Testimonials />
    </div>
  );
};
