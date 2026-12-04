
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  House,
} from "lucide-react";

import "./RentHero.css";

export default function RentHero() {
  return (
    <section className="rent-hero-section">
      <div className="rent-hero-background" aria-hidden="true" />

      <div className="container">
        <div className="rent-hero-content">

          {/* BREADCRUMB */}
          <nav className="rent-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Rent Properties</span>
          </nav>

          {/* HERO CONTENT */}
          <div className="rent-hero-text">
            <span className="rent-hero-eyebrow">
              <span />
              FIND YOUR NEXT RENTAL HOME
            </span>

            <h1>
              Your Next Home,
              <span> On Your Terms.</span>
            </h1>

            <p>
              Looking for a place to call home? We're preparing
              a collection of rental properties to make your
              search simpler. Stay connected with us for updates.
            </p>

            <div className="rent-hero-actions">
              <Link href="#rent-coming-soon" className="rent-hero-primary">
                Discover What's Coming
                <ArrowRight size={18} />
              </Link>

              <Link href="/contact" className="rent-hero-secondary">
                Contact Our Team
              </Link>
            </div>

            <div className="rent-hero-note">
              <House size={17} />
              <span>Rental property listings coming soon</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
