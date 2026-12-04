
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowRight,
  MessageSquareText,
  User,
  LoaderCircle,
} from "lucide-react";

import "./ContactForm.css";

type FormStatus = "idle" | "submitting" | "error";

export default function ContactForm() {
  const router = useRouter();

  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const enquiryData = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      enquiryType: String(
        formData.get("enquiryType") ?? ""
      ),
      message: String(formData.get("message") ?? "").trim(),
    };

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiryData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your enquiry."
        );
      }

      // Clear form after successful submission
      form.reset();

      // Redirect only after Supabase confirms insertion
      router.push("/thank-you");

    } catch (error) {
      console.error("Contact form submission error:", error);

      setStatus("error");

      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <section
      className="contact-form-section"
      id="contact-form"
    >
      <div className="container contact-form__container">

        {/* INTRODUCTION */}

        <div className="contact-form__intro">

          <span className="contact-form__eyebrow">
            SEND US A MESSAGE
          </span>

          <h2>
            Tell Us What
            <span> You're Looking For.</span>
          </h2>

          <p>
            Share a few details about your requirements.
            Our team can use them to understand your enquiry
            and help you with the next step.
          </p>

          <div className="contact-form__note">
            <MessageSquareText size={21} />

            <div>
              <strong>
                Let's start a conversation.
              </strong>

              <span>
                Every property journey starts with
                understanding what matters to you.
              </span>
            </div>
          </div>

        </div>

        {/* FORM */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="contact-form__form-heading">

            <div className="contact-form__form-icon">
              <User size={21} />
            </div>

            <div>
              <h3>Property Enquiry</h3>
              <p>Fill in your details below</p>
            </div>

          </div>

          <div className="contact-form__fields">

            {/* FULL NAME */}

            <div className="contact-form__field">

              <label htmlFor="contact-name">
                Full Name *
              </label>

              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="Enter your full name"
                autoComplete="name"
                maxLength={100}
                required
                disabled={status === "submitting"}
              />

            </div>

            {/* PHONE NUMBER */}

            <div className="contact-form__field">

              <label htmlFor="contact-phone">
                Phone Number *
              </label>

              <input
                type="tel"
                id="contact-phone"
                name="phone"
                placeholder="Enter your phone number"
                autoComplete="tel"
                inputMode="tel"
                maxLength={20}
                required
                disabled={status === "submitting"}
              />

            </div>

            {/* EMAIL */}

            <div className="contact-form__field">

              <label htmlFor="contact-email">
                Email Address
              </label>

              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                maxLength={254}
                disabled={status === "submitting"}
              />

            </div>

            {/* ENQUIRY TYPE */}

            <div className="contact-form__field">

              <label htmlFor="contact-type">
                Enquiry Type *
              </label>

              <select
                id="contact-type"
                name="enquiryType"
                defaultValue=""
                required
                disabled={status === "submitting"}
              >
                <option value="" disabled>
                  Select enquiry type
                </option>

                <option value="buy">
                  Buying a Property
                </option>

                <option value="rent">
                  Renting a Property
                </option>

                <option value="sell">
                  Selling a Property
                </option>

                <option value="general">
                  General Enquiry
                </option>

              </select>

            </div>

            {/* MESSAGE */}

            <div className="contact-form__field contact-form__field--full">

              <label htmlFor="contact-message">
                Your Message *
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell us about your property requirements..."
                maxLength={3000}
                required
                disabled={status === "submitting"}
              />

            </div>

          </div>

          {/* ERROR MESSAGE */}

          {status === "error" && (
            <p
              className="contact-form__feedback contact-form__feedback--error"
              role="alert"
            >
              {feedback}
            </p>
          )}

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="contact-form__submit"
            disabled={status === "submitting"}
          >

            {status === "submitting" ? (
              <>
                <LoaderCircle
                  size={18}
                  className="contact-form__spinner"
                />
                Submitting Enquiry...
              </>
            ) : (
              <>
                Submit Enquiry
                <ArrowRight size={18} />
              </>
            )}

          </button>

          <p className="contact-form__disclaimer">
            By submitting this form, you agree to be contacted
            regarding your enquiry.
          </p>

        </form>

      </div>
    </section>
  );
}
