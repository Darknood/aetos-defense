import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import GRCSection from "@/components/GRCSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import IntelligenceSection from "@/components/IntelligenceSection";
import AcademySection from "@/components/AcademySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ServicesSection />
      <GRCSection />
      <ArchitectureSection />
      <IntelligenceSection />
      <AcademySection />
      <Footer />
    </div>
  );
};

export default Index;
