
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  MoveRight,
} from "lucide-react";

import "./OwnerCTA.css";

// Replace with your actual WhatsApp business number.
const WHATSAPP_NUMBER = "918506051013";

export default function OwnerCTA() {
  const message =
    "Hello THE REAL TRACK! I am looking for a property and would like assistance from your team.";

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <section className="owner-cta-section">
      <div className="container">
        <div className="owner-cta-wrapper">
          {/* DECORATIVE ELEMENTS */}
          <div className="owner-cta-decoration owner-cta-decoration-one" />
          <div className="owner-cta-decoration owner-cta-decoration-two" />

          <div className="owner-cta-content">
            <span className="owner-cta-eyebrow">
              YOUR NEXT HOME STARTS HERE
            </span>

            <h2>
              Ready to Find Your
              <span> Perfect Home?</span>
            </h2>

            <p>
              Explore available properties or connect with our team
              to arrange a site visit. We're here to help you take
              the next step towards your new home.
            </p>

            <div className="owner-cta-actions">
              <Link href="/buy" className="owner-cta-primary">
                Explore Properties
                <ArrowRight size={18} />
              </Link>

              <Link href="/contact" className="owner-cta-secondary">
                Contact Our Team
                <MoveRight size={18} />
              </Link>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="owner-cta-whatsapp"
            >
              <MessageCircle size={17} />
              Prefer WhatsApp? Chat With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
