
import {
  Handshake,
  MessagesSquare,
  House,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import "./AboutWhyChooseUs.css";

const benefits = [
  {
    number: "01",
    title: "Customer-Focused Approach",
    description:
      "We take time to understand your property requirements and help you explore options that match your needs.",
    icon: Handshake,
  },
  {
    number: "02",
    title: "Clear Communication",
    description:
      "We believe property decisions become easier when information and communication are straightforward.",
    icon: MessagesSquare,
  },
  {
    number: "03",
    title: "Property Options",
    description:
      "Explore available residential properties and understand their details before taking your next step.",
    icon: House,
  },
  {
    number: "04",
    title: "Convenient Assistance",
    description:
      "From your first enquiry to arranging a property visit, we aim to make the process more convenient.",
    icon: CalendarCheck,
  },
];

export default function AboutWhyChooseUs() {
  return (
    <section className="about-why">
      <div className="container about-why__container">

        {/* Section Heading */}
        <div className="about-why__heading">
          <span className="about-why__eyebrow">
            THE REAL TRACK ADVANTAGE
          </span>

          <h2>
            Why Choose
            <span> THE REAL TRACK?</span>
          </h2>

          <p>
            Property decisions matter. We focus on making your
            journey more convenient through clear communication,
            useful information, and customer-focused assistance.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="about-why__grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                className="about-why__card"
                key={benefit.number}
              >
                <div className="about-why__card-top">
                  <div className="about-why__icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <span className="about-why__number">
                    {benefit.number}
                  </span>
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>

                <div className="about-why__card-line" />
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="about-why__bottom">
          <div>
            <span className="about-why__bottom-label">
              LET'S FIND YOUR NEXT HOME
            </span>

            <h3>
              Your Property Journey Starts With A Conversation.
            </h3>
          </div>

          <Link href="/contact" className="about-why__cta">
            Connect With Us
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
