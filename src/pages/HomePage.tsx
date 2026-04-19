import React from 'react';
import { Hero } from '../components/Hero';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { ProductShowcase } from '../components/ProductShowcase';
import { Stats } from '../components/Stats';
import { Testimonials } from '../components/Testimonials';
import { CtaSection } from '../components/CtaSection';
export function HomePage() {
  return (
    <div className="bg-black">
      <Hero />
      <FeaturedProducts />
      <ProductShowcase />
      <Stats />
      <Testimonials />
      <CtaSection />
    </div>);

}