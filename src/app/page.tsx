import HeroSection from "@/components/home/HeroSection";
import ValueProposition from "@/components/home/ValueProposition";
import SpecialOffers from "@/components/home/SpecialOffers";
import PricingSection from "@/components/home/PricingSection";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ComparisonSection from "@/components/home/ComparisonSection";
import LocationsSection from "@/components/home/LocationsSection";
import CTAFormSection from "@/components/home/CTAFormSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValueProposition />
      <SpecialOffers />
      <PricingSection />
      <ServicesShowcase />
      <TestimonialsSection />
      <ComparisonSection />
      <LocationsSection />
      <CTAFormSection />
    </>
  );
}
