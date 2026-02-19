import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

import IntegrationsSection from "@/components/IntegrationsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import QuizFormSection from "@/components/QuizFormSection";
import Footer from "@/components/Footer";
import AutomationSection from "@/components/PainPointsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AutomationSection />
      <IntegrationsSection />
      <PricingSection />
      <TestimonialsSection />
      <QuizFormSection />
      <Footer />
    </div>
  );
};

export default Index;
