import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { WhyUsSection } from '../components/landing/WhyUsSection';
import { LeadFormSection } from '../components/landing/LeadFormSection';

export const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <WhyUsSection />
      <LeadFormSection />
    </div>
  );
};
