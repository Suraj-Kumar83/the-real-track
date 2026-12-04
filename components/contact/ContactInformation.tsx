
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import "./ContactInformation.css";

const contactItems = [
  {
    icon: Phone,
    label: "CALL US",
    title: "Speak With Our Team",
    description: "Have a question? Connect with us directly.",
    value: "+91 85060 51013",
    href: "tel:+918506051013",
  },
  {
    icon: Mail,
    label: "EMAIL US",
    title: "Send Us an Email",
    description: "Share your requirements or property enquiry.",
    value: "therealtrackproperty@gmail.com",
    href: "mailto:therealtrackproperty@gmail.com",
  },
  {
    icon: MapPin,
    label: "OUR LOCATION",
    title: "Visit Our Office",
    description: "Connect with us for a personal discussion.",
    value: "Tech Zone IV, Greater Noida, Uttar Pradesh, India, 201318",
    href: "https://www.google.com/maps/search/?api=1&query=Techzone+IV%2C+Greater+Noida%2C+Uttar+Pradesh%2C+India",
  },
];

export default function ContactInformation() {
  return (
    <section className="contact-info">
      <div className="container contact-info__container">

        <div className="contact-info__heading">
          <span className="contact-info__eyebrow">
            GET IN TOUCH
          </span>

          <h2>
            We're Just a
            <span> Conversation Away.</span>
          </h2>

          <p>
            Choose the most convenient way to connect with
            THE REAL TRACK.
          </p>
        </div>

        <div className="contact-info__grid">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <article className="contact-info__card" key={item.label}>
                <div className="contact-info__icon">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                <span className="contact-info__label">
                  {item.label}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link
                  href={item.href}
                  className="contact-info__link"
                  target={item.label === "OUR LOCATION" ? "_blank" : undefined}
                  rel={item.label === "OUR LOCATION" ? "noopener noreferrer" : undefined}
                >
                  {item.value}
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
