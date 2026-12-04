
import Link from "next/link";
import { CheckCircle2, Home, Phone } from "lucide-react";

export const metadata = {
  title: "Thank You | THE REAL TRACK",
  description: "Your property enquiry has been received.",
};

export default function ThankYouPage() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "50px 20px",
        background: "#F8FAFC",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "620px",
          padding: "45px 25px",
          textAlign: "center",
          background: "#FFFFFF",
          border: "1px solid #E9EEF3",
          borderRadius: "7px",
        }}
      >
        <CheckCircle2
          size={58}
          color="#B88619"
          strokeWidth={1.5}
        />

        <h1
          style={{
            marginTop: "22px",
            color: "#02203D",
            fontSize: "36px",
          }}
        >
          Thank You!
        </h1>

        <h2 style={{ color: "#B88619", fontSize: "22px" }}>
          Your Enquiry Has Been Received
        </h2>

        <p
          style={{
            marginTop: "18px",
            color: "#64748B",
            fontSize: "14px",
            lineHeight: 1.8,
          }}
        >
          Thank you for contacting THE REAL TRACK.
          Our team will review your requirements and
          get in touch with you shortly.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginTop: "30px",
          }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "13px 20px",
              color: "#FFFFFF",
              background: "#02203D",
              textDecoration: "none",
              borderRadius: "4px",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            <Home size={17} />
            Back to Home
          </Link>

          <a
            href="tel:+918506051013"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "13px 20px",
              color: "#02203D",
              background: "#FFFFFF",
              border: "1px solid #02203D",
              textDecoration: "none",
              borderRadius: "4px",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            <Phone size={17} />
            Contact Us
          </a>
        </div>

        <p
          style={{
            marginTop: "35px",
            color: "#02203D",
            fontSize: "13px",
            fontWeight: 800,
            letterSpacing: "1px",
          }}
        >
          THE REAL TRACK
        </p>

        <p
          style={{
            marginTop: "5px",
            color: "#B88619",
            fontSize: "10px",
            letterSpacing: "2px",
          }}
        >
          SAHI GHAR, SAHI RAASTA.
        </p>
      </div>
    </main>
  );
}
