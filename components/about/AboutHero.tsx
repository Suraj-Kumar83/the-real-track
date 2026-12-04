
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero__overlay" />

      <div className="container about-hero__container">
        <div className="about-hero__content">
          <div className="about-hero__breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>

          <span className="about-hero__eyebrow">
            <Home size={15} />
            GET TO KNOW US
          </span>

          <h1>
            More Than Properties.
            <span> A Better Way Home.</span>
          </h1>

          <p>
            At THE REAL TRACK, we make your property journey simpler.
            Whether you are looking for your next home or exploring
            property opportunities, we help you take the right steps
            with clarity and confidence.
          </p>

          <div className="about-hero__actions">
            <Link href="/buy" className="about-hero__primary">
              Explore Properties
              <ArrowRight size={18} />
            </Link>

            <Link href="/contact" className="about-hero__secondary">
              Talk to Our Team
            </Link>
          </div>
        </div>

        <div className="about-hero__bottom">
          <span>THE REAL TRACK</span>
          <span>SAHI GHAR, SAHI RAASTA.</span>
        </div>
      </div>
    </section>
  );
}
