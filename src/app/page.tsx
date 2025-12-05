import React from "react";
import EnhancedHero from "@/components/landing/EnhancedHero";
import WhyChooseRoya from "@/components/landing/WhyChooseRoya";
import CircularFlowchart from "@/components/landing/CircularFlowchart";
import Personas from "@/components/landing/Personas";
import VisionCTA from "@/components/landing/VisionCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <EnhancedHero />
      <WhyChooseRoya />
      <CircularFlowchart />
      <Personas />
      <VisionCTA />
      <Footer />
    </main>
  );
}
