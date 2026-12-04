
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Maximize2,
  Building2,
  MapPin,
} from "lucide-react";

import "./FeaturedProperties.css";

const WHATSAPP_NUMBER = "918506051013";

const properties = [
  {
    id: "T16-203",
    slug: "nirala-estate-t16-203",
    title: "3 BHK Apartment",
    location: "Nirala Estate",
    configuration: "3 BHK",
    area: "1,335 sq.ft.",
    floor: "2nd Floor",
    price: "₹1.40 Cr",
    image: "/images/T16-203.jpg",
    featured: true,
  },
  {
    id: "T2-1503",
    slug: "nirala-estate-t2-1503",
    title: "2 BHK Apartment with Store",
    location: "Nirala Estate",
    configuration: "2 BHK + Store",
    area: "955 sq.ft.",
    floor: null,
    price: "₹93 Lakh",
    image: "/images/T2-1503.png",
    featured: false,
  },
];

type Property = (typeof properties)[number];

function getWhatsAppLink(property: Property) {
  const message = [
    "Hello THE REAL TRACK!",
    "",
    "I am interested in this property and would like to schedule a site visit.",
    "",
    `Property ID: ${property.id}`,
    `Property: ${property.title}`,
    `Location: ${property.location}`,
    `Configuration: ${property.configuration}`,
    `Area: ${property.area}`,
    `Floor: ${property.floor ?? "Not specified"}`,
    `Asking Price: ${property.price}`,
    "",
    "Please let me know the available dates and timings for a site visit.",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function FeaturedProperties() {
  return (
    <section className="featured-section" aria-labelledby="featured-title">
      <div className="container">

        <div className="featured-header">
          <div className="featured-heading-content">
            <span className="featured-eyebrow">
              <span />
              CURATED PROPERTY COLLECTION
            </span>

            <h2 id="featured-title" className="featured-title">
              Find a Place to <span>Call Home.</span>
            </h2>

            <p className="featured-description">
              Discover thoughtfully selected homes at Nirala Estate.
              Explore property details and arrange a personal site visit
              with our team.
            </p>
          </div>

          <Link href="/buy" className="featured-view-all">
            Explore All Properties
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="featured-grid">
          {properties.map((property) => (
            <article className="property-card" key={property.id}>

              <Link
                href={`/property/${property.slug}`}
                className="property-card-image"
                aria-label={`View ${property.title} at ${property.location}`}
                style={{
                  backgroundImage: `url('${property.image}')`,
                }}
              >
                <span className="property-image-overlay" />

                <span className="property-location-tag">
                  <MapPin size={13} />
                  {property.location}
                </span>

                {property.featured && (
                  <span className="property-featured-tag">
                    FEATURED
                  </span>
                )}

                <span className="property-image-reference">
                  REF. {property.id}
                </span>
              </Link>

              <div className="property-card-content">

                <div className="property-card-top">
                  <div className="property-card-heading">
                    <span className="property-card-label">
                      RESIDENTIAL APARTMENT
                    </span>

                    <h3 className="property-card-title">
                      {property.title}
                    </h3>
                  </div>

                  <div className="property-price">
                    <span>ASKING PRICE</span>
                    <strong>{property.price}</strong>
                  </div>
                </div>

                <div className="property-card-location">
                  <MapPin size={14} />
                  <span>{property.location}</span>
                </div>

                <div className="property-specifications">
                  <div className="property-specification">
                    <BedDouble size={16} />
                    <span>{property.configuration}</span>
                  </div>

                  <div className="property-specification">
                    <Maximize2 size={15} />
                    <span>{property.area}</span>
                  </div>

                  {property.floor && (
                    <div className="property-specification">
                      <Building2 size={15} />
                      <span>{property.floor}</span>
                    </div>
                  )}
                </div>

                <div className="property-card-footer">
                  <span className="property-id">
                    PROPERTY ID: {property.id}
                  </span>

                  <Link
                    href={`/property/${property.slug}`}
                    className="property-details-link"
                    aria-label={`View details of ${property.id}`}
                  >
                    View Details
                    <ArrowRight size={15} />
                  </Link>
                </div>

                <a
                  href={getWhatsAppLink(property)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="property-whatsapp-btn"
                  aria-label={`Schedule a site visit for property ${property.id} on WhatsApp`}
                >
                  <svg
                    viewBox="0 0 32 32"
                    width="18"
                    height="18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16.01 3C8.84 3 3.01 8.82 3.01 15.99c0 2.29.6 4.53 1.74 6.51L3 29l6.68-1.75a12.95 12.95 0 0 0 6.32 1.64h.01c7.17 0 13-5.83 13-13S23.18 3 16.01 3zm0 23.7h-.01c-1.97 0-3.91-.53-5.6-1.53l-.4-.24-3.96 1.04 1.06-3.86-.26-.4a10.68 10.68 0 0 1-1.65-5.72c0-5.96 4.85-10.8 10.82-10.8 2.89 0 5.6 1.13 7.64 3.17a10.74 10.74 0 0 1 3.17 7.65c0 5.96-4.85 10.8-10.81 10.8zm5.93-8.09c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.27c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
                  </svg>

                  Schedule a Site Visit
                  <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="featured-bottom">
          <div>
            <span className="featured-bottom-label">
              NEED ASSISTANCE?
            </span>

            <p>
              Looking for something different?
              <span> Let our team help you find the right home.</span>
            </p>
          </div>

          <Link href="/contact" className="featured-contact-link">
            Talk to Our Team
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
