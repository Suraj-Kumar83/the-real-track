
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import "./AboutIntro.css";

const highlights = [
  "A simpler way to explore property options",
  "Clear communication throughout your journey",
  "Personal assistance with property enquiries",
];

export default function AboutIntro() {
  return (
    <section className="about-intro">
      <div className="container about-intro__container">

        {/* Image Side */}
        <div className="about-intro__visual">
          <div className="about-intro__image">
            <Image
              src="/images/about-intro.png"
              alt="Modern residential property with contemporary architecture"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="about-intro__photo"
            />
          </div>

          <div className="about-intro__image-caption">
            <span className="about-intro__caption-line" />
            <span>YOUR PROPERTY JOURNEY STARTS HERE</span>
          </div>

          <div className="about-intro__visual-tag">
            <span>THE REAL TRACK</span>
            <strong>SAHI GHAR,<br />SAHI RAASTA.</strong>
          </div>
        </div>

        {/* Content Side */}
        <div className="about-intro__content">
          <span className="about-intro__eyebrow">
            ABOUT THE REAL TRACK
          </span>

          <h2>
            Helping You Find
            <span> The Right Place</span>
          </h2>

          <p className="about-intro__description">
            Finding the right property is an important decision.
            At THE REAL TRACK, our goal is to make that journey
            easier, clearer, and more convenient.
          </p>

          <p className="about-intro__description about-intro__description--secondary">
            We connect people with property opportunities and
            assist them in exploring available options, understanding
            property details, and taking the next step with confidence.
          </p>

          <div className="about-intro__highlights">
            {highlights.map((item) => (
              <div className="about-intro__highlight" key={item}>
                <CheckCircle2 size={19} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <Link href="/contact" className="about-intro__link">
            Get to Know Us
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
