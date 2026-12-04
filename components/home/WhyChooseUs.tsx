
import Link from "next/link";
import {
  House,
  FileText,
  Headset,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";

import "./WhyChooseUs.css";

const benefits = [
  {
    icon: House,
    title: "Property Assistance",
    description:
      "Get help exploring properties that match your requirements and preferences.",
  },
  {
    icon: FileText,
    title: "Clear Information",
    description:
      "Understand property details and pricing before taking your next step.",
  },
  {
    icon: Headset,
    title: "Personal Support",
    description:
      "Get guidance and assistance throughout your property search journey.",
  },
  {
    icon: CalendarCheck,
    title: "Site Visit Assistance",
    description:
      "Interested in a property? Get assistance with arranging a site visit.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-choose-section" aria-labelledby="why-choose-title">
      <div className="container">
        <div className="why-choose-layout">
          <div className="why-choose-content">
            <span className="why-choose-eyebrow">
              THE REAL TRACK ADVANTAGE
            </span>

            <h2 id="why-choose-title">
              Finding Your Home Should Feel <span>Simple.</span>
            </h2>

            <p className="why-choose-description">
              Property decisions matter. We make your search easier with
              clear information, personal assistance, and support at every
              step.
            </p>

            <Link href="/contact" className="why-choose-cta">
              Talk to Our Team
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="why-choose-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article className="why-choose-card" key={benefit.title}>
                  <div className="why-choose-card-top">
                    <div className="why-choose-icon">
                      <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                    </div>

                    <span className="why-choose-number">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
