
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  House,
} from "lucide-react";

import "./BuyHero.css";

export default function BuyHero() {
  return (
    <section className="buy-hero-section">
      <div className="buy-hero-background" aria-hidden="true" />

      <div className="container">
        <div className="buy-hero-content">

          {/* BREADCRUMB */}
          <nav className="buy-hero-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Buy Properties</span>
          </nav>

          {/* HERO TEXT */}
          <div className="buy-hero-text">
            <span className="buy-hero-eyebrow">
              <span className="buy-hero-eyebrow-line" />
              EXPLORE PROPERTIES FOR SALE
            </span>

            <h1>
              Find a Home That
              <span> Fits Your Life.</span>
            </h1>

            <p>
              Discover residential properties that match your
              requirements. Explore available homes, compare your
              options, and take the first step towards owning
              your perfect space.
            </p>

            {/* HERO ACTIONS */}
            <div className="buy-hero-actions">
              <Link href="#available-properties" className="buy-hero-primary">
                Explore Properties
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link href="/contact" className="buy-hero-secondary">
                Talk to Our Team
              </Link>
            </div>

            {/* TRUST POINT */}
            <div className="buy-hero-note">
              <House size={17} aria-hidden="true" />
              <span>Explore available residential properties</span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BRAND STRIP */}
      <div className="buy-hero-bottom">
        <div className="container">
          <span>THE REAL TRACK</span>
          <span className="buy-hero-bottom-divider" />
          <span>SAHI GHAR, SAHI RAASTA.</span>
        </div>
      </div>
    </section>
  );
}
