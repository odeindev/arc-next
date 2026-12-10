import { FeaturesSection } from "@/features/home/features-section";
import { HeroSection } from "@/features/home/hero/hero-section";

import React from "react";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
    </main>
  );
}
