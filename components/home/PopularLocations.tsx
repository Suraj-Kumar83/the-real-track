
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Building2,
} from "lucide-react";

import "./PopularLocations.css";

const locations = [
  {
    name: "Greater Noida",
    subtitle: "Discover homes in a growing destination",
    description:
      "Explore residential apartments and find a home that matches your lifestyle.",
    propertyType: "Residential Properties",
    image: "/images/locations/greater-noida.jpg",
    slug: "Greater Noida",
    className: "location-card-large",
  },
  {
    name: "Noida",
    subtitle: "Find your next address in Noida",
    description:
      "Explore residential options across Noida.",
    propertyType: "Residential Properties",
    image: "/images/locations/noida.jpg",
    slug: "Noida",
    className: "",
  },
  {
    name: "Dadri",
    subtitle: "Explore homes in Dadri",
    description:
      "Discover residential property options in and around Dadri.",
    propertyType: "Residential Properties",
    image: "/images/locations/dadri.jpg",
    slug: "Dadri",
    className: "",
  },
];

export default function PopularLocations() {
  return (
    <section
      className="locations-section"
      aria-labelledby="locations-title"
    >
      <div className="container">

        {/* SECTION HEADER */}
        <div className="locations-header">

          <div className="locations-heading-content">
            <span className="locations-eyebrow">
              <span />
              EXPLORE BY LOCATION
            </span>

            <h2 id="locations-title" className="locations-title">
              Find Your Home
              <br />
              in the <span>Right Location.</span>
            </h2>

            <p className="locations-description">
              The right home starts with the right neighbourhood.
              Explore residential properties across our focus locations
              and discover where your next address could be.
            </p>
          </div>

          <div className="locations-heading-note">
            <MapPin size={19} />
            <span>Explore properties by area</span>
          </div>

        </div>

        {/* LOCATION CARDS */}
        <div className="locations-grid">

          {locations.map((location) => (
            <article
              key={location.slug}
              className={`location-card ${location.className}`}
            >
              <div
                className="location-card-background"
                style={{
                  backgroundImage: `url("${location.image}")`,
                }}
                aria-hidden="true"
              />

              <div className="location-card-overlay" />

              <div className="location-card-content">

                <div className="location-card-top">
                  <span className="location-card-category">
                    <Building2 size={14} />
                    {location.propertyType}
                  </span>

                  <span className="location-card-icon">
                    <MapPin size={18} />
                  </span>
                </div>

                <div className="location-card-bottom">
                  <span className="location-card-subtitle">
                    {location.subtitle}
                  </span>

                  <h3>{location.name}</h3>

                  <p>{location.description}</p>

                  <Link
                    href={`/buy?location=${encodeURIComponent(location.slug)}`}
                    className="location-explore-link"
                    aria-label={`Explore properties in ${location.name}`}
                  >
                    Explore Location
                    <ArrowUpRight size={18} />
                  </Link>
                </div>

              </div>
            </article>
          ))}

        </div>

        {/* BOTTOM INFORMATION */}
        <div className="locations-bottom">
          <div className="locations-bottom-line" />

          <p>
            Looking for a property in another area?
            <Link href="/contact">
              Talk to our team
              <ArrowUpRight size={15} />
            </Link>
          </p>
        </div>

      </div>
    </section>
  );
}
