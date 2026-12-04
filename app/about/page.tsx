
import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import AboutWhyChooseUs from "@/components/about/AboutWhyChooseUs";

export const metadata: Metadata = {
  title: "About Us | THE REAL TRACK",
  description:
    "Get to know THE REAL TRACK. We aim to make your property journey simpler with a clear, customer-focused approach to finding your next home.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutIntro />
      <AboutMissionVision />
       <AboutWhyChooseUs />
    </main>
  );
}
