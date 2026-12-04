
import Link from "next/link";
import {
  ArrowRight,
  Search,
  MapPin,
  Building2,
  ChevronDown,
} from "lucide-react";

import "./Hero.css";

const locations = [
  "Greater Noida",
  "Noida",
  "Dadri",
];

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-background" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            <span>THE REAL TRACK</span>
            <span className="hero-eyebrow-line" />
          </div>

          <h1 className="hero-title">
            Find a Home
            <br />
            That Feels <span>Right.</span>
          </h1>

          <p className="hero-description">
            Discover residential properties across Noida and
            Greater Noida. Explore your options, compare homes
            and take the next step towards your new address.
          </p>

          <div className="hero-search-wrapper">
            <div className="hero-search-heading">
              <div>
                <span className="hero-search-kicker">
                  START YOUR PROPERTY SEARCH
                </span>
                <h2>Find your perfect property</h2>
              </div>

              <div className="hero-search-icon">
                <Building2 size={23} />
              </div>
            </div>

            <form action="/buy" method="GET" className="hero-search-form">

              <div className="hero-field">
                <label htmlFor="hero-location">
                  <MapPin size={16} />
                  Preferred Location
                </label>

                <div className="hero-input-wrapper">
                  <select
                    id="hero-location"
                    name="location"
                    defaultValue=""
                  >
                    <option value="">Select Location</option>
                    <option value="Greater Noida">Greater Noida</option>
                    <option value="Noida">Noida</option>
                    <option value="Dadri">Dadri</option>
                  </select>

                  <ChevronDown size={17} />
                </div>
              </div>

              <div className="hero-field">
                <label htmlFor="hero-property-type">
                  <Building2 size={16} />
                  Property Type
                </label>

                <div className="hero-input-wrapper">
                  <select
                    id="hero-property-type"
                    name="propertyType"
                    defaultValue=""
                  >
                    <option value="">All Properties</option>
                    <option value="Apartment">Apartment / Flat</option>
                  </select>

                  <ChevronDown size={17} />
                </div>
              </div>

              <button type="submit" className="hero-search-button">
                <Search size={19} />
                <span>Search Properties</span>
                <ArrowRight size={17} />
              </button>

            </form>

            <div className="hero-search-footer">
              <span>Popular searches:</span>

              <div className="hero-location-links">
                {locations.map((location) => (
                  <Link
                    key={location}
                    href={`/buy?location=${encodeURIComponent(location)}`}
                  >
                    {location}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-bottom-content">
            <div className="hero-bottom-copy">
              <span className="hero-bottom-dot" />
              <span>
                Your next address starts with the right choice.
              </span>
            </div>

            <Link href="/buy" className="hero-explore-link">
              Explore Properties
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </div>

      <div className="hero-scroll-indicator" aria-hidden="true">
        <span />
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
