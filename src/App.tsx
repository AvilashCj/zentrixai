import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import Stats from './components/Stats';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWorks from './components/HowItWorks';
import Solutions from './components/Solutions';
import CaseStudies from './components/CaseStudies';
import Industries from './components/Industries';
import Testimonials from './components/Testimonials';
import TechStack from './components/TechStack';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#F4F3EF] text-[#140F19] overflow-x-hidden selection:bg-[#FF4F18]/20 selection:text-[#140F19]" id="root-viewport">
      {/* Fixed Navigation Header */}
      <Header />

      {/* Primary visual sections */}
      <main>
        {/* Hero Banner with custom generated browser mockup */}
        <Hero />

        {/* Brand integrations block */}
        <Trust />

        {/* Grid of custom service capabilities */}
        <Services />

        {/* Results stats and why-us details */}
        <Stats />

        {/* Why Choose Zentrix AI details */}
        <WhyChooseUs />

        {/* Timeline roadmap of integration steps */}
        <HowItWorks />

        {/* Bento grid of ready-to-deploy AI designs with category filters */}
        <Solutions />

        {/* Structured client success case studies */}
        <CaseStudies />

        {/* Sectors and Industries we serve */}
        <Industries />

        {/* Rating cards client feedback carousel */}
        <Testimonials />

        {/* Integration technologies badges */}
        <TechStack />

        {/* Fully functional dropdown accordions */}
        <FAQ />

        {/* Strategy strategist booking form with interactive budget range buttons */}
        <ContactForm />
      </main>

      {/* Sitemap sitemap footer */}
      <Footer />
    </div>
  );
}
