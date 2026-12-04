
import Link from "next/link";
import Image from "next/image";
import {
    ArrowUpRight,
    MapPin,
    Mail,
    Phone,
    ArrowRight,
    ShieldCheck,
} from "lucide-react";

import "./Footer.css";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Buy Property", href: "/buy" },
    { label: "Rent Property", href: "/rent" },
    { label: "List Your Property", href: "/list-property" },
    { label: "Contact Us", href: "/contact" },
];

const propertyLinks = [
    { label: "Residential Properties", href: "/buy?type=residential" },
    { label: "Commercial Properties", href: "/buy?type=commercial" },
    { label: "Apartments & Flats", href: "/buy?type=apartment" },
    { label: "Independent Houses", href: "/buy?type=independent-house" },
    { label: "Rental Properties", href: "/rent" },
];

const locationLinks = [
    { label: "Greater Noida", href: "/locations/greater-noida" },
    { label: "Noida", href: "/locations/noida" },
    { label: "Dadri", href: "/locations/dadri" },
];

export default function Footer() {
    return (
        <footer className="site-footer">

            {/* MAIN FOOTER */}
            <div className="footer-main">
                <div className="footer-container">

                    {/* BRAND COLUMN */}
                    <div className="footer-brand-column">

                        <Link href="/" className="footer-brand">
                            <Image
                                src="/logo-track.png"
                                alt="THE REAL TRACK - Sahi Ghar, Sahi Raasta"
                                width={255}
                                height={82}
                                className="footer-brand-logo"
                            />
                        </Link>

                        <p className="footer-brand-description">
                            Finding the right property should feel simple.
                            Explore trusted property options, discover
                            promising locations and take your next step
                            towards the perfect address with THE REAL TRACK.
                        </p>

                        <div className="footer-brand-highlight">
                            <ShieldCheck size={18} />
                            <span>Your Property Journey, Made Simpler.</span>
                        </div>

                       
                    </div>

                    {/* QUICK LINKS */}
                    <div className="footer-link-column">
                        <h3>Quick Links</h3>
                        <span className="footer-heading-line" />

                        {quickLinks.map((link) => (
                            <Link key={link.label} href={link.href}>
                                <span>{link.label}</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        ))}
                    </div>

                    {/* PROPERTY LINKS */}
                    <div className="footer-link-column">
                        <h3>Properties</h3>
                        <span className="footer-heading-line" />

                        {propertyLinks.map((link) => (
                            <Link key={link.label} href={link.href}>
                                <span>{link.label}</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        ))}
                    </div>

                    {/* LOCATION LINKS */}
                    <div className="footer-link-column">
                        <h3>Explore Locations</h3>
                        <span className="footer-heading-line" />

                        {locationLinks.map((link) => (
                            <Link key={link.label} href={link.href}>
                                <span>{link.label}</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        ))}

                        <div className="footer-location-note">
                            <MapPin size={17} />
                            <p>
                                Discover properties across Noida,
                                Greater Noida and Dadri.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* CONTACT STRIP */}
            <div className="footer-contact-strip">
                <div className="footer-container footer-contact-inner">

                    <div className="footer-contact-item">
                        <div className="footer-contact-icon">
                            <MapPin size={20} />
                        </div>
                        <div className="footer-contact-content">
                            <span>OUR SERVICE AREAS</span>
                            <strong>Noida, Greater Noida & Dadri</strong>
                        </div>
                    </div>

                    <div className="footer-contact-item">
                        <div className="footer-contact-icon">
                            <Mail size={20} />
                        </div>
                        <div className="footer-contact-content">
                            <span>EMAIL US</span>
                            <a href="mailto:therealtackproperty@gmail.com">
                                therealtackproperty@gmail.com
                            </a>
                        </div>
                    </div>

                    <div className="footer-contact-item">
                        <div className="footer-contact-icon">
                            <Phone size={20} />
                        </div>
                        <div className="footer-contact-content">
                            <span>LET'S CONNECT</span>
                            <Link href="/contact">Talk to our team</Link>
                        </div>
                    </div>

                    <Link
                        href="/contact"
                        className="footer-contact-button"
                    >
                        Get in Touch
                        <ArrowRight size={17} />
                    </Link>

                </div>
            </div>

            {/* BOTTOM FOOTER */}
            <div className="footer-bottom">
                <div className="footer-container footer-bottom-inner">

                    <p>
                        © 2026 THE REAL TRACK.
                        All rights reserved.
                    </p>

                    <div className="footer-legal-links">
                        <Link href="/privacy-policy">
                            Privacy Policy
                        </Link>

                        <Link href="/terms-and-conditions">
                            Terms & Conditions
                        </Link>

                        <Link href="/disclaimer">
                            Disclaimer
                        </Link>
                    </div>

                    <span className="footer-tagline">
                        SAHI GHAR, SAHI RAASTA.
                    </span>

                </div>
            </div>

        </footer>
    );
}
