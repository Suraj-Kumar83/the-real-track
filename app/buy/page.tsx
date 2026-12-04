
import { Suspense } from "react";

import BuyHero from "@/components/buy/BuyHero";
import BuyPropertyFilters from "@/components/buy/BuyPropertyFilters";
import BuyPropertyListings from "@/components/buy/BuyPropertyListings";
import BuyEnquiryCTA from "@/components/buy/BuyEnquiryCTA";

export const metadata = {
  title: "Buy Properties | THE REAL TRACK",
  description:
    "Explore residential properties for sale with THE REAL TRACK. Compare available homes, check property details, and schedule a site visit.",
};

type SearchParams = {
  keyword?: string | string[];
  configuration?: string | string[];
  budget?: string | string[];
  sort?: string | string[];
};

function ListingsFallback() {
  return (
    <section
      className="buy-listings-section"
      id="available-properties"
      aria-label="Loading properties"
    >
      <div className="container">
        <p>Loading available properties...</p>
      </div>
    </section>
  );
}

export default function BuyPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <main>
      <BuyHero />

      <BuyPropertyFilters />

      <Suspense fallback={<ListingsFallback />}>
        <BuyPropertyListings searchParams={searchParams} />
      </Suspense>

        <BuyEnquiryCTA />
    </main>
  );
}
