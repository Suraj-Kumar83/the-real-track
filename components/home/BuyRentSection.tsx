
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  KeyRound,
  LockKeyhole,
  CheckCircle2,
} from "lucide-react";

import "./BuyRentSection.css";

export default function BuyRentSection() {
  return (
    <section
      className="buy-rent-section"
      aria-labelledby="buy-rent-title"
    >
      <div className="container">

        {/* SECTION INTRO */}
        <div className="buy-rent-header">
          <span className="buy-rent-eyebrow">
            <span />
            YOUR PROPERTY JOURNEY STARTS HERE
          </span>

          <h2 id="buy-rent-title">
            Looking to Buy or <span>Rent?</span>
          </h2>

          <p>
            Whether you're searching for a place to call your own
            or looking for a home on rent, THE REAL TRACK is here
            to help you find the right direction.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="buy-rent-grid">

          {/* BUY CARD */}
          <article className="buy-rent-card buy-card">

            <div className="buy-rent-card-top">
              <div className="buy-rent-icon">
                <Building2 size={27} />
              </div>

              <span className="buy-rent-status buy-status">
                <CheckCircle2 size={14} />
                AVAILABLE NOW
              </span>
            </div>

            <div className="buy-rent-card-content">
              <span className="buy-rent-card-label">
                FIND YOUR DREAM HOME
              </span>

              <h3>Buy a Property</h3>

              <p>
                Explore available residential properties,
                compare your options and take the next step
                towards owning your home.
              </p>

              <Link href="/buy" className="buy-rent-cta buy-cta">
                Explore Properties
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="buy-rent-card-decoration" aria-hidden="true">
              <Building2 size={145} strokeWidth={0.7} />
            </div>

          </article>

          {/* RENT CARD */}
          <article className="buy-rent-card rent-card">

            <div className="buy-rent-card-top">
              <div className="buy-rent-icon rent-icon">
                <KeyRound size={27} />
              </div>

              <span className="buy-rent-status rent-status">
                <LockKeyhole size={13} />
                COMING SOON
              </span>
            </div>

            <div className="buy-rent-card-content">
              <span className="buy-rent-card-label">
                FIND YOUR NEXT STAY
              </span>

              <h3>Rent a Property</h3>

              <p>
                Looking for a home on rent? Our rental property
                discovery experience is coming soon. Stay connected
                for upcoming listings.
              </p>

              <Link href="/rent" className="buy-rent-cta rent-cta">
                Discover What's Coming
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="buy-rent-card-decoration" aria-hidden="true">
              <KeyRound size={145} strokeWidth={0.7} />
            </div>

            <div className="rent-lock-overlay" aria-hidden="true">
              <LockKeyhole size={19} />
            </div>

          </article>

        </div>

        {/* BOTTOM NOTE */}
        <div className="buy-rent-bottom">
          <span className="buy-rent-bottom-line" />
          <p>
            One destination for your property journey.
            <strong> Sahi Ghar, Sahi Raasta.</strong>
          </p>
        </div>

      </div>
    </section>
  );
}
