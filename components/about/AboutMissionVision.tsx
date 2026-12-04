
import { ArrowUpRight, Eye, Target } from "lucide-react";
import Link from "next/link";
import "./AboutMissionVision.css";

export default function AboutMissionVision() {
  return (
    <section className="about-mv">
      <div className="container about-mv__container">

        <div className="about-mv__heading">
          <span className="about-mv__eyebrow">
            WHAT DRIVES US
          </span>

          <h2>
            Our Purpose.
            <span> Our Direction.</span>
          </h2>

          <p>
            Every property journey deserves clarity, thoughtful
            guidance, and a better experience.
          </p>
        </div>

        <div className="about-mv__grid">

          {/* Mission Card */}
          <article className="about-mv__card about-mv__card--mission">
            <div className="about-mv__card-top">
              <div className="about-mv__icon">
                <Target size={27} strokeWidth={1.7} />
              </div>
              <span className="about-mv__number">01</span>
            </div>

            <span className="about-mv__label">
              OUR MISSION
            </span>

            <h3>
              Making Your Property Journey
              <span> Simpler & Smarter.</span>
            </h3>

            <p>
              Our mission is to make finding the right property
              a more straightforward experience. We aim to connect
              people with suitable property options through clear
              communication, useful information, and personal assistance.
            </p>

            <div className="about-mv__card-footer">
              <span>CLARITY</span>
              <span className="about-mv__footer-dot" />
              <span>CONVENIENCE</span>
              <span className="about-mv__footer-dot" />
              <span>CONFIDENCE</span>
            </div>
          </article>

          {/* Vision Card */}
          <article className="about-mv__card about-mv__card--vision">
            <div className="about-mv__card-top">
              <div className="about-mv__icon">
                <Eye size={27} strokeWidth={1.7} />
              </div>
              <span className="about-mv__number">02</span>
            </div>

            <span className="about-mv__label">
              OUR VISION
            </span>

            <h3>
              A Better Way to
              <span> Discover Properties.</span>
            </h3>

            <p>
              We envision a property discovery experience built
              around trust, transparency, and customer needs.
              Our goal is to help people explore their options
              and move forward with greater confidence.
            </p>

            <div className="about-mv__card-footer">
              <span>TRUST</span>
              <span className="about-mv__footer-dot" />
              <span>TRANSPARENCY</span>
              <span className="about-mv__footer-dot" />
              <span>GROWTH</span>
            </div>
          </article>

        </div>

        <div className="about-mv__bottom">
          <p>
            The right property decision starts with the right
            information.
          </p>

          <Link href="/buy" className="about-mv__link">
            Explore Properties
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
