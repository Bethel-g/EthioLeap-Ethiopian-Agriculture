"use client";

import Hero from "@/components/public/Hero";
import AboutPreview from "@/components/public/AboutPreview";
import ServicesGrid from "@/components/public/ServicesGrid";
import StatsCounter from "@/components/public/StatsCounter";
import WhyChooseUs from "@/components/public/WhyChooseUs";
import TestimonialsCarousel from "@/components/public/TestimonialsCarousel";
import PartnersLogos from "@/components/public/PartnersLogos";
import CTASection from "@/components/public/CTASection";
import NewsPreview from "@/components/public/NewsPreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <StatsCounter />
      <WhyChooseUs />
      <TestimonialsCarousel />
      <PartnersLogos />
      <CTASection />
      <NewsPreview />
    </>
  );
}
