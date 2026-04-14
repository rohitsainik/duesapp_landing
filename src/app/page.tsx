"use client";

import { useState, useEffect } from "react";
import Loader from "@/components/Loader";
import HeroSection from "@/components/section/HeroSection";
import FeaturesSection from "@/components/section/FeaturesSection";
import HowItWorksSection from "@/components/section/HowItWorksSection";
import DashboardPreviewSection from "@/components/section/DashboardPreviewSection";
import SecuritySection from "@/components/section/SecuritySection";
import TestimonialsSection from "@/components/section/TestimonialsSection";
import CTASection from "@/components/section/CTASection";

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate page load delay (e.g., API/data load)
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <Loader />}

      <main
        className={`transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        {/* <DashboardPreviewSection /> */}
        {/* <SecuritySection /> */}
        {/* <TestimonialsSection /> */}
        <CTASection />
      </main>
    </>
  );
}
