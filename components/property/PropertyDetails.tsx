
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Building2,
  Maximize2,
  MessageCircle,
  MapPin,
  Layers3,
  CalendarCheck,
  ExternalLink,
  Waves,
  Dumbbell,
  Trees,
  Trophy,
  Users,
  HeartPulse,
  CarFront,
  House,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Images,
  CheckCircle2,
  MoveUpRight,
} from "lucide-react";

import type { Property } from "@/data/properties";
import {
  projectInformation,
  propertyAmenities,
} from "@/data/properties";

import "./PropertyDetails.css";

const WHATSAPP_NUMBER = "918506051013";

type PropertyDetailsProps = {
  property: Property;
};

function getAmenityIcon(category: string) {
  switch (category) {
    case "Recreation":
      return <Waves size={23} />;

    case "Fitness":
      return <Dumbbell size={23} />;

    case "Sports":
      return <Trophy size={23} />;

    case "Family":
    case "Community":
      return <Users size={23} />;

    case "Wellness":
      return <HeartPulse size={23} />;

    case "Landscape":
      return <Trees size={23} />;

    case "Convenience":
      return <CarFront size={23} />;

    default:
      return <House size={23} />;
  }
}

export default function PropertyDetails({
  property,
}: PropertyDetailsProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const gallery = property.gallery.filter(
    (item) => item.type === "image"
  );

  const currentImage = gallery[activeImage];

  const whatsappMessage = encodeURIComponent(
    `Hello THE REAL TRACK, I am interested in ${property.project}. Property ID: ${property.id}. Please share more details and help me schedule a site visit.`
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  function nextImage() {
    if (!gallery.length) return;

    setActiveImage((current) =>
      current === gallery.length - 1 ? 0 : current + 1
    );
  }

  function previousImage() {
    if (!gallery.length) return;

    setActiveImage((current) =>
      current === 0 ? gallery.length - 1 : current - 1
    );
  }

  function closeLightbox() {
    setLightboxOpen(false);
  }

  useEffect(() => {
    if (!lightboxOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, gallery.length]);

  return (
    <main className="property-detail">
      <div className="property-detail__container">

        {/* BREADCRUMB */}

        <nav
          className="property-detail__breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <Link href="/buy">Buy Properties</Link>
          <ChevronRight size={14} />
          <span>{property.id}</span>
        </nav>

        {/* PROPERTY HEADER */}

        <section className="property-detail__heading">
          <div className="property-detail__heading-content">
            <div className="property-detail__eyebrow">
              <span className="property-detail__eyebrow-dot" />
              {property.project}
            </div>

            <h1>{property.title}</h1>

            <p className="property-detail__location">
              <MapPin size={18} />
              <span>{projectInformation.address}</span>
            </p>

            <div className="property-detail__reference">
              <span>PROPERTY ID</span>
              <strong>{property.id}</strong>
            </div>
          </div>

          <div className="property-detail__price">
            <span className="property-detail__price-label">
              ASKING PRICE
            </span>

            <strong>{property.priceLabel}</strong>

            <span className="property-detail__price-note">
              Contact us for availability and details
            </span>

            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Enquire about this property
              <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* PHOTO GALLERY + VIDEO TOUR */}

        <section className="property-detail__media-layout">

          {/* PHOTO GALLERY */}

          <div className="property-detail__gallery">
            <div className="property-detail__media-heading">
              <div>
                <span className="property-detail__section-label">
                  PROPERTY GALLERY
                </span>
                <h2>Explore the Property</h2>
              </div>

              <span className="property-detail__media-count">
                <Images size={16} />
                {gallery.length} Photos
              </span>
            </div>

            <div className="property-gallery">
              <div className="property-gallery__main">
                <Image
                  src={currentImage?.src || property.image}
                  alt={
                    currentImage?.alt ||
                    `${property.project} ${property.configuration} apartment`
                  }
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="property-gallery__main-image"
                />

                <div className="property-gallery__top-label">
                  <span />
                  PROPERTY ID: {property.id}
                </div>

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="property-gallery__arrow property-gallery__arrow--left"
                      onClick={previousImage}
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={22} />
                    </button>

                    <button
                      type="button"
                      className="property-gallery__arrow property-gallery__arrow--right"
                      onClick={nextImage}
                      aria-label="Next image"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}

                <div className="property-gallery__bottom">
                  <button
                    type="button"
                    className="property-gallery__expand"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen image viewer"
                  >
                    <Maximize2 size={16} />
                    View Fullscreen
                  </button>

                  <span className="property-gallery__counter">
                    {gallery.length > 0
                      ? `${activeImage + 1} / ${gallery.length}`
                      : "1 / 1"}
                  </span>
                </div>
              </div>

              {/* THUMBNAILS */}

              {gallery.length > 1 && (
                <div className="property-gallery__thumbnails">
                  {gallery.map((item, index) => (
                    <button
                      key={`${item.src}-${index}`}
                      type="button"
                      className={`property-gallery__thumbnail ${
                        activeImage === index
                          ? "property-gallery__thumbnail--active"
                          : ""
                      }`}
                      onClick={() => setActiveImage(index)}
                      aria-label={`View property image ${index + 1}`}
                      aria-current={
                        activeImage === index ? "true" : undefined
                      }
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={100}
                        height={160}
                        sizes="90px"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="property-gallery__footer">
                <div>
                  <Images size={17} />
                  <span>Property photographs</span>
                </div>

                <span>Select an image to explore</span>
              </div>
            </div>
          </div>

          {/* VIDEO TOUR */}

          <div className="property-detail__videos">
            <div className="property-detail__media-heading">
              <div>
                <span className="property-detail__section-label">
                  VIRTUAL PROPERTY TOUR
                </span>
                <h2>Take a Closer Look</h2>
              </div>
            </div>

            <p className="property-detail__video-intro">
              Explore the property through its video walkthrough.
              Get a better understanding of the spaces before
              arranging your visit.
            </p>

            {property.videos.length > 0 ? (
              <div className="property-detail__video-grid">
                {property.videos.map((video, index) => (
                  <article
                    className="property-detail__video-card"
                    key={video}
                  >
                    <div className="property-detail__video-wrapper">
                      <video
                        controls
                        preload="metadata"
                        playsInline
                        poster={property.image}
                      >
                        <source src={video} type="video/mp4" />
                        Your browser does not support video playback.
                      </video>

                      <span className="property-detail__video-badge">
                        <Play size={13} fill="currentColor" />
                        VIDEO TOUR
                      </span>
                    </div>

                    <div className="property-detail__video-caption">
                      <span className="property-detail__video-icon">
                        <Play size={18} fill="currentColor" />
                      </span>

                      <div>
                        <strong>Property Walkthrough</strong>
                        <span>
                          {property.id} · Video {index + 1}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="property-detail__video-empty">
                <span>
                  <Play size={26} />
                </span>
                <strong>Video tour coming soon</strong>
                <p>We are preparing a virtual walkthrough of this property.</p>
              </div>
            )}

            <div className="property-detail__video-note">
              <CheckCircle2 size={17} />
              <span>Watch the walkthrough before scheduling a visit.</span>
            </div>
          </div>
        </section>

        {/* FULLSCREEN IMAGE VIEWER */}

        {lightboxOpen && (
          <div
            className="property-gallery__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Property image viewer"
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="property-gallery__lightbox-close"
              onClick={closeLightbox}
              aria-label="Close fullscreen viewer"
            >
              <X size={25} />
            </button>

            {gallery.length > 1 && (
              <button
                type="button"
                className="property-gallery__lightbox-arrow property-gallery__lightbox-arrow--left"
                onClick={(event) => {
                  event.stopPropagation();
                  previousImage();
                }}
                aria-label="Previous image"
              >
                <ChevronLeft size={30} />
              </button>
            )}

            <div
              className="property-gallery__lightbox-image"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={currentImage?.src || property.image}
                alt={currentImage?.alt || property.title}
                fill
                sizes="100vw"
                priority
              />
            </div>

            {gallery.length > 1 && (
              <button
                type="button"
                className="property-gallery__lightbox-arrow property-gallery__lightbox-arrow--right"
                onClick={(event) => {
                  event.stopPropagation();
                  nextImage();
                }}
                aria-label="Next image"
              >
                <ChevronRight size={30} />
              </button>
            )}

            <div className="property-gallery__lightbox-counter">
              {activeImage + 1} / {gallery.length || 1}
            </div>
          </div>
        )}

        {/* QUICK PROPERTY SPECIFICATIONS */}

        <section
          className="property-detail__quick-info"
          aria-label="Property specifications"
        >
          <div className="property-detail__info-item">
            <span className="property-detail__info-icon">
              <BedDouble size={23} />
            </span>

            <div>
              <span>Configuration</span>
              <strong>{property.configuration}</strong>
            </div>
          </div>

          <div className="property-detail__info-item">
            <span className="property-detail__info-icon">
              <Maximize2 size={22} />
            </span>

            <div>
              <span>Property Area</span>
              <strong>
                {property.area.toLocaleString("en-IN")} sq. ft.
              </strong>
            </div>
          </div>

          <div className="property-detail__info-item">
            <span className="property-detail__info-icon">
              <Layers3 size={22} />
            </span>

            <div>
              <span>Floor</span>
              <strong>{property.floor}</strong>
            </div>
          </div>

          <div className="property-detail__info-item">
            <span className="property-detail__info-icon">
              <Building2 size={22} />
            </span>

            <div>
              <span>Project</span>
              <strong>{property.project}</strong>
            </div>
          </div>
        </section>

        {/* PROPERTY OVERVIEW + ENQUIRY */}

        <section className="property-detail__content">

          <div className="property-detail__overview">
            <span className="property-detail__section-label">
              PROPERTY OVERVIEW
            </span>

            <h2>About This Property</h2>

            <p>{property.description}</p>

            <div className="property-detail__overview-note">
              <MapPin size={20} />
              <span>
                Contact our team for exact property location,
                current availability and additional information.
              </span>
            </div>

            <div className="property-detail__overview-id">
              <span>Property Reference</span>
              <strong>{property.id}</strong>
            </div>
          </div>

          {/* ENQUIRY CARD */}

          <aside className="property-detail__enquiry">
            <div className="property-detail__enquiry-top">
              <span className="property-detail__enquiry-icon">
                <MessageCircle size={21} />
              </span>

              <span>PERSONAL PROPERTY ASSISTANCE</span>
            </div>

            <span className="property-detail__section-label">
              INTERESTED IN THIS PROPERTY?
            </span>

            <h3>Let's Help You Find Your Next Home.</h3>

            <p>
              Speak with our team to get property details,
              confirm availability or arrange a site visit.
            </p>

            <div className="property-detail__enquiry-price">
              <span>Listed Property Price</span>
              <strong>{property.priceLabel}</strong>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="property-detail__whatsapp"
            >
              <MessageCircle size={19} />
              Enquire on WhatsApp
              <ArrowRight size={18} />
            </a>

            <Link
              href="/contact"
              className="property-detail__contact"
            >
              Contact Our Team
              <MoveUpRight size={17} />
            </Link>

            <div className="property-detail__visit-note">
              <CalendarCheck size={18} />
              <span>Ask us to arrange a property visit.</span>
            </div>
          </aside>
        </section>

        {/* PROJECT LOCATION */}

        <section className="property-location">
          <div className="property-location__main">
            <span className="property-detail__section-label">
              PROJECT LOCATION
            </span>

            <h2>{projectInformation.name}</h2>

            <p>
              <MapPin size={19} />
              <span>{projectInformation.address}</span>
            </p>

            <a
              href={projectInformation.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="property-location__map-link"
            >
              View Location on Google Maps
              <ExternalLink size={17} />
            </a>
          </div>

          <div className="property-location__details">
            <div>
              <span>Developer</span>
              <strong>{projectInformation.developer}</strong>
            </div>

            <div>
              <span>Project Status</span>
              <strong>{projectInformation.status}</strong>
            </div>

            <div>
              <span>Property Reference</span>
              <strong>{property.id}</strong>
            </div>
          </div>
        </section>

        {/* AMENITIES */}

        <section className="property-amenities">
          <div className="property-amenities__heading">
            <span className="property-detail__section-label">
              LIFESTYLE & FACILITIES
            </span>

            <h2>Amenities at Nirala Estate</h2>

            <p>
              Explore the recreational, fitness, sports and
              community facilities listed for the development.
            </p>
          </div>

          <div className="property-amenities__grid">
            {propertyAmenities.map((amenity) => (
              <div
                className="property-amenities__item"
                key={amenity.name}
              >
                <span className="property-amenities__icon">
                  {getAmenityIcon(amenity.category)}
                </span>

                <div className="property-amenities__item-content">
                  <strong>{amenity.name}</strong>
                  <span>{amenity.category}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="property-amenities__disclaimer">
            Amenities are based on published project information.
            Please confirm phase-wise access, current availability
            and applicable facility conditions with the project
            management before making a purchase decision.
          </p>
        </section>

        {/* BOTTOM CTA */}

        <section className="property-detail__bottom-cta">
          <div className="property-detail__bottom-content">
            <span>YOUR NEXT HOME STARTS HERE</span>

            <h2>Ready to Explore This Property?</h2>

            <p>
              Get in touch with our team for more information
              or to arrange your property visit.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="property-detail__bottom-button"
          >
            Talk to Our Team
            <ArrowRight size={19} />
          </a>
        </section>

        {/* BACK TO LISTINGS */}

        <div className="property-detail__back">
          <Link href="/buy">
            <ArrowLeft size={18} />
            Back to All Properties
          </Link>
        </div>
      </div>
    </main>
  );
}
