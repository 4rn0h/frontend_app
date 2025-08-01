import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { FeaturedCars } from '../components/home/FeaturedCars';
import { Testimonials } from '../components/home/Testimonials';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedCars />
      <Testimonials />
    </main>
  );
}