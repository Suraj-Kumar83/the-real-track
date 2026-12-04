
import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | THE REAL TRACK",
  description:
    "Contact THE REAL TRACK for property enquiries, buying assistance, and property visits. Get in touch with our team.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactInformation />
      <ContactForm />
    </main>
  );
}
