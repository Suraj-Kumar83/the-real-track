
import Link from "next/link";
import { ArrowRight, Headset } from "lucide-react";

import "./BuyEnquiryCTA.css";

const WHATSAPP_NUMBER = "918506051013";

export default function BuyEnquiryCTA() {
  const message =
    "Hello THE REAL TRACK! I am looking to buy a residential property. Please help me explore suitable available options and arrange a site visit.";

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <section className="buy-enquiry-section">
      <div className="container">
        <div className="buy-enquiry-wrapper">

          <div className="buy-enquiry-decoration" />

          <div className="buy-enquiry-icon">
            <Headset size={27} strokeWidth={1.7} />
          </div>

          <div className="buy-enquiry-content">
            <span className="buy-enquiry-eyebrow">
              LET'S FIND YOUR NEXT HOME
            </span>

            <h2>
              Haven't Found the
              <span> Right Property Yet?</span>
            </h2>

            <p>
              Tell us what you're looking for. Connect with our team
              to explore available properties and arrange a site visit.
            </p>

            <div className="buy-enquiry-actions">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="buy-enquiry-whatsapp"
              >
                <svg
                  viewBox="0 0 32 32"
                  width="19"
                  height="19"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16.01 3C8.84 3 3.01 8.82 3.01 15.99c0 2.29.6 4.53 1.74 6.51L3 29l6.68-1.75a12.95 12.95 0 0 0 6.32 1.64h.01c7.17 0 13-5.83 13-13S23.18 3 16.01 3zm0 23.7h-.01c-1.97 0-3.91-.53-5.6-1.53l-.4-.24-3.96 1.04 1.06-3.86-.26-.4a10.68 10.68 0 0 1-1.65-5.72c0-5.96 4.85-10.8 10.82-10.8 2.89 0 5.6 1.13 7.64 3.17a10.74 10.74 0 0 1 3.17 7.65c0 5.96-4.85 10.8-10.81 10.8zm5.93-8.09c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.27c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
                </svg>
                Find My Property
                <ArrowRight size={17} />
              </a>

              <Link
                href="/contact"
                className="buy-enquiry-contact"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="buy-enquiry-brand">
            THE REAL TRACK
          </div>

        </div>
      </div>
    </section>
  );
}
