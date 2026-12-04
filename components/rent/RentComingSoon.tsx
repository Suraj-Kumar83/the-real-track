
import Link from "next/link";
import {
  BellRing,
  CalendarClock,
  House,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

import "./RentComingSoon.css";

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

export default function RentComingSoon() {
  const message =
    "Hello THE REAL TRACK! I am looking for a rental property. Please let me know when rental listings become available.";

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <section
      className="rent-coming-section"
      id="rent-coming-soon"
      aria-labelledby="rent-coming-title"
    >
      <div className="container">

        <div className="rent-coming-wrapper">

          {/* DECORATIVE BACKGROUND */}
          <div className="rent-coming-circle rent-coming-circle-one" />
          <div className="rent-coming-circle rent-coming-circle-two" />

          {/* COMING SOON LABEL */}
          <div className="rent-coming-status">
            <span className="rent-status-dot" />
            RENTAL LISTINGS COMING SOON
          </div>

          {/* ICON */}
          <div className="rent-coming-icon">
            <House size={32} strokeWidth={1.5} />
          </div>

          {/* CONTENT */}
          <div className="rent-coming-content">
            <span className="rent-coming-eyebrow">
              SOMETHING NEW IS ON THE WAY
            </span>

            <h2 id="rent-coming-title">
              Your Next Rental Home
              <span> Is Coming Soon.</span>
            </h2>

            <p>
              We're working on bringing you a selection of residential
              rental properties. Soon, you'll be able to explore
              available homes and find a place that fits your needs.
            </p>

            {/* INFORMATION POINTS */}
            <div className="rent-coming-points">
              <div>
                <CalendarClock size={19} />
                <span>Rental listings are being prepared</span>
              </div>

              <div>
                <BellRing size={19} />
                <span>Stay connected for upcoming availability</span>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="rent-coming-actions">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rent-coming-whatsapp"
              >
                <MessageCircle size={18} />
                Notify Me on WhatsApp
                <ArrowRight size={16} />
              </a>

              <Link
                href="/buy"
                className="rent-coming-buy"
              >
                Explore Properties for Sale
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* BRAND */}
          <div className="rent-coming-brand">
            THE REAL TRACK
          </div>

        </div>

      </div>
    </section>
  );
}
