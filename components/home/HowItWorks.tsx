
import Link from "next/link";
import {
  Search,
  MessageCircle,
  CalendarCheck,
  ArrowRight,
  Check,
} from "lucide-react";

import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    label: "STEP ONE",
    title: "Discover Properties",
    description:
      "Explore available homes, compare configurations, and find properties that suit your requirements.",
    icon: Search,
    points: [
      "Explore available properties",
      "Compare price and specifications",
    ],
  },
  {
    number: "02",
    label: "STEP TWO",
    title: "Connect With Us",
    description:
      "Found something you like? Enquire through WhatsApp and get assistance from our team.",
    icon: MessageCircle,
    points: [
      "Enquire about your preferred property",
      "Get assistance from our team",
    ],
  },
  {
    number: "03",
    label: "STEP THREE",
    title: "Visit & Decide",
    description:
      "Arrange a property visit, experience the space, and take your next step with clarity.",
    icon: CalendarCheck,
    points: [
      "Schedule a site visit",
      "Explore the property in person",
    ],
  },
];

export default function HowItWorks() {
  return (
    <section
      className="how-it-works-section"
      aria-labelledby="how-heading-title"
    >
      <div className="container">

        {/* SECTION HEADING */}
        <div className="how-heading">
          <span className="how-eyebrow">
            <span className="how-eyebrow-line" />
            A SIMPLE WAY FORWARD
          </span>

          <h2 id="how-heading-title">
            Your Journey to a New Home,
            <span> Made Simple.</span>
          </h2>

          <p>
            Finding the right property doesn't have to be complicated.
            Follow three simple steps to explore, connect, and experience
            your preferred home.
          </p>
        </div>

        {/* PROCESS STEPS */}
        <div className="how-steps-grid">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="how-step-card" key={step.number}>

                <div className="how-card-top">
                  <span className="how-step-number">
                    {step.number}
                  </span>

                  <span className="how-step-label">
                    {step.label}
                  </span>

                  <div className="how-step-icon">
                    <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                </div>

                <h3>{step.title}</h3>

                <p className="how-step-description">
                  {step.description}
                </p>

                <div className="how-step-divider" />

                <ul className="how-step-points">
                  {step.points.map((point) => (
                    <li key={point}>
                      <span className="how-check-icon">
                        <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

              </article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="how-bottom">
          <div className="how-bottom-content">
            <span>YOUR NEXT STEP STARTS HERE</span>
            <h3>Found your kind of home?</h3>
            <p>
              Explore the available properties and take the first step.
            </p>
          </div>

          <Link href="/buy" className="how-cta-button">
            Explore Properties
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

      </div>
    </section>
  );
}
