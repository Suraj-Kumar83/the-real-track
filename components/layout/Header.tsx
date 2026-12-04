
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import "./Header.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Buy", href: "/buy" },
  { label: "Rent", href: "/rent" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">

        {/* BRAND LOGO */}
        <Link href="/" className="brand" onClick={closeMenu}>
          <Image
            src="/logo-track.png"
            alt="The Real Track - Sahi Ghar, Sahi Raasta"
            width={270}
            height={85}
            priority
            className="brand-logo"
          />
        </Link>

        {/* DESKTOP & MOBILE NAVIGATION */}
        <nav
          id="main-navigation"
          className={`main-nav ${menuOpen ? "nav-open" : ""}`}
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/buy"
            className="mobile-list-link"
            onClick={closeMenu}
          >
            Listed Property
            <ArrowRight size={18} />
          </Link>
        </nav>

        {/* DESKTOP ACTION */}
        <div className="header-actions">
          <Link href="/buy" className="button button-primary">
            Listed Property
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}
