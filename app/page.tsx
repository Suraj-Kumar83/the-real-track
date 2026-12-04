import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import PopularLocations from "@/components/home/PopularLocations";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import OwnerCTA from "@/components/home/OwnerCTA";
import BuyRentSection from "@/components/home/BuyRentSection";

export default function HomePage() {
  return (
    <>
  <main>
        <Hero />
        <BuyRentSection />
        <FeaturedProperties />
        <WhyChooseUs />
        <HowItWorks />
        <OwnerCTA />
      </main>

    </>
  );
}
