import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhatWeAre from "@/components/WhatWeAre";
import HorizontalScroll from "@/components/HorizontalScroll";
import WeBelieve from "@/components/WeBelieve";
import PoweredByLive from "@/components/PoweredByLive";
import TrustedPartners from "@/components/TrustedPartners";
import CaseStudies from "@/components/CaseStudies";
import IdeasSection from "@/components/IdeasSection";
import InteractiveParticles from "@/components/InteractiveParticles";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <HeroSection />
      <WhatWeAre />
      <HorizontalScroll />
      <WeBelieve />
      <PoweredByLive />
      <TrustedPartners />
      <CaseStudies />
      <IdeasSection />
      <InteractiveParticles />
      <Footer />
    </div>
  );
};

export default Index;
