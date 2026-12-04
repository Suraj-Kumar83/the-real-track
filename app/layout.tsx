
import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),

  title: {
    default: "The Real Track | Find Your Perfect Property",
    template: "%s | The Real Track",
  },

  description:
    "Explore residential properties for sale and rent with The Real Track. Discover available homes, compare property details, and schedule a site visit.",

  applicationName: "The Real Track",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
