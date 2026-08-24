import React from 'react';
import { Hero } from '../components/Hero';
import { FeaturedServices } from '../components/FeaturedServices';
import { WhyUs } from '../components/WhyUs';
import { Testimonials } from '../components/Testimonials';
import { HomeCTA } from '../components/HomeCTA';

export const HomePage = ({ cart, onToggleCart }) => {
  return (
    <>
      {/* Editorial Hero Banner */}
      <Hero />

      {/* Featured Services Showcase (Top 3 popular with catalog link) */}
      <FeaturedServices cart={cart} onToggleCart={onToggleCart} />

      {/* Why Choose MagicSpa Pillars */}
      <WhyUs />

      {/* Client Feedback Highlights */}
      <Testimonials />

      {/* Conversion Banner CTA */}
      <HomeCTA />
    </>
  );
};
