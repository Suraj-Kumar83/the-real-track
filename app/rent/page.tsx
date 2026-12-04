
import type { Metadata } from "next";

import RentHero from "@/components/rent/RentHero";
import RentComingSoon from "@/components/rent/RentComingSoon";

export const metadata: Metadata = {
  title: "Rent Properties | Coming Soon | THE REAL TRACK",
  description:
    "Rental property listings are coming soon to THE REAL TRACK. Stay connected for updates on upcoming residential rental properties.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function RentPage() {
  return (
    <main>
      <RentHero />
      <RentComingSoon />
    </main>
  );
}
