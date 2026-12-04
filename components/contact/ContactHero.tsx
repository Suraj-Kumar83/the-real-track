
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import "./ContactHero.css";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero__overlay" />

      <div className="container contact-hero__container">
        <div className="contact-hero__content">
          <div className="contact-hero__breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>

          <span className="contact-hero__eyebrow">
            WE'RE HERE TO HELP
          </span>

          <h1>
            Let's Find the
            <span> Right Way Forward.</span>
          </h1>

          <p>
            Looking for your next home or have a property-related
            enquiry? Connect with THE REAL TRACK. We're here to
            understand your requirements and help you take the
            next step.
          </p>

          <div className="contact-hero__actions">
            <Link href="#contact-form" className="contact-hero__primary">
              Send an Enquiry
              <ArrowRight size={18} />
            </Link>

            <Link href="/buy" className="contact-hero__secondary">
              Explore Properties
            </Link>
          </div>
        </div>

        <div className="contact-hero__bottom">
          <span>THE REAL TRACK</span>
          <span>SAHI GHAR, SAHI RAASTA.</span>
        </div>
      </div>
    </section>
  );
}
