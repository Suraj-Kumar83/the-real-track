
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import PropertyDetails from "@/components/property/PropertyDetails";
import {
  properties,
  getPropertyBySlug,
} from "@/data/properties";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// Generate static routes for all properties.
export function generateStaticParams() {
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

// Generate unique SEO metadata for each property.
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Property Not Found | THE REAL TRACK",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  return {
    title: `${property.title} at ${property.project} | THE REAL TRACK`,
    description: property.description,
    openGraph: {
      title: `${property.title} at ${property.project}`,
      description: property.description,
      images: [
        {
          url: property.image,
          alt: `${property.title} at ${property.project}`,
        },
      ],
      type: "website",
    },
  };
}

// Property content
async function PropertyPageContent({
  params,
}: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return <PropertyDetails property={property} />;
}

// Dynamic property details page.
export default function PropertyPage({
  params,
}: PageProps) {
  return (
    <Suspense fallback={<PropertyLoading />}>
      <PropertyPageContent params={params} />
    </Suspense>
  );
}

// Loading fallback
function PropertyLoading() {
  return (
    <div className="property-page-loading">
      Loading property details...
    </div>
  );
}
