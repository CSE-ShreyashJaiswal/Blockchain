"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import SupporterWall from "@/components/SupporterWall";
import TipForm from "@/components/TipForm";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  // Key to force SupporterWall re-fetch after a new tip
  const [wallKey, setWallKey] = useState(0);

  const refreshWall = useCallback(() => {
    setWallKey((k) => k + 1);
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <HeroSection />

        <HowItWorks />

        <div className="section-divider" />

        <SupporterWall key={wallKey} />

        <div className="section-divider" />

        <TipForm onTipSent={refreshWall} />

        <CTASection />
      </main>

      <Footer />
    </>
  );
}
