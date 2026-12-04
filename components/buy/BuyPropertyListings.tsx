
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BedDouble,
  Maximize2,
  Building2,
  MapPin,
  MessageCircle,
  SlidersHorizontal,
  Search,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

import "./BuyPropertyListings.css";

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const properties = [
  {
    id: "T16-203",
    slug: "nirala-estate-t16-203",
    title: "3 BHK Apartment",
    location: "Nirala Estate",
    configuration: "3 BHK",
    configurationValue: "3",
    area: "1,335 sq.ft.",
    areaValue: 1335,
    floor: "2nd Floor",
    price: "₹1.40 Cr",
    priceValue: 14000000,
    image: "/images/T16-203.jpg",
    featured: true,
  },
  {
    id: "T2-1503",
    slug: "nirala-estate-t2-1503",
    title: "2 BHK Apartment with Store",
    location: "Nirala Estate",
    configuration: "2 BHK + Store",
    configurationValue: "2",
    area: "955 sq.ft.",
    areaValue: 955,
    floor: null,
    price: "₹93 Lakh",
    priceValue: 9300000,
    image: "/images/T2-1503.png",
    featured: false,
  },
  {
    id: "T5-908",
    slug: "nirala-estate-t5-908",
    title: "2 BHK Apartment with Store",
    location: "Nirala Estate",
    configuration: "2 BHK + Store",
    configurationValue: "2",
    area: "955 sq.ft.",
    areaValue: 955,
    floor: "9th Floor",
    price: "₹90 Lakh",
    priceValue: 9000000,
    image: "/images/T5-908.jpg",
    featured: false,
  },
  {
    id: "T5-708",
    slug: "nirala-estate-t5-708",
    title: "2 BHK Apartment with Store",
    location: "Nirala Estate",
    configuration: "2 BHK + Store",
    configurationValue: "2",
    area: "955 sq.ft.",
    areaValue: 955,
    floor: "7th Floor",
    price: "₹90 Lakh",
    priceValue: 9000000,
    image: "/images/T5-708.png",
    featured: false,
  },
];

type SearchParams = {
  keyword?: string | string[];
  configuration?: string | string[];
  budget?: string | string[];
  sort?: string | string[];
};

function getValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function getWhatsAppLink(property: (typeof properties)[number]) {
  const message = [
    "Hello THE REAL TRACK!",
    "",
    "I am interested in this property and would like to schedule a site visit.",
    "",
    `Property ID: ${property.id}`,
    `Property: ${property.title}`,
    `Configuration: ${property.configuration}`,
    `Area: ${property.area}`,
    `Asking Price: ${property.price}`,
    "",
    "Please let me know the available dates and timings for a site visit.",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default async function BuyPropertyListings({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const keyword = getValue(params.keyword).trim().toLowerCase();
  const configuration = getValue(params.configuration);
  const budget = getValue(params.budget);
  const sort = getValue(params.sort) || "recommended";

  let filteredProperties = properties.filter((property) => {
    const matchesKeyword =
      !keyword ||
      property.id.toLowerCase().includes(keyword) ||
      property.title.toLowerCase().includes(keyword) ||
      property.location.toLowerCase().includes(keyword);

    const matchesConfiguration =
      !configuration ||
      property.configurationValue === configuration;

    let matchesBudget = true;

    if (budget === "under-1cr") {
      matchesBudget = property.priceValue < 10000000;
    } else if (budget === "1cr-1.5cr") {
      matchesBudget =
        property.priceValue >= 10000000 &&
        property.priceValue <= 15000000;
    } else if (budget === "above-1.5cr") {
      matchesBudget = property.priceValue > 15000000;
    }

    return matchesKeyword && matchesConfiguration && matchesBudget;
  });

  if (sort === "price-low") {
    filteredProperties.sort((a, b) => a.priceValue - b.priceValue);
  } else if (sort === "price-high") {
    filteredProperties.sort((a, b) => b.priceValue - a.priceValue);
  } else if (sort === "area-large") {
    filteredProperties.sort((a, b) => b.areaValue - a.areaValue);
  }

  const hasFilters = Boolean(keyword || configuration || budget);

  return (
    <section
      className="buy-listings-section"
      id="available-properties"
      aria-labelledby="buy-listings-title"
    >
      <div className="buy-listings-container">

        {/* SECTION HEADER */}

        <div className="buy-listings-header">
          <div className="buy-listings-header__content">
            <span className="buy-listings-eyebrow">
              <span className="buy-listings-eyebrow__line" />
              EXPLORE OUR COLLECTION
            </span>

            <h2 id="buy-listings-title">
              Find a Place to Call Home.
            </h2>

            <p>
              Explore our available properties, compare the details
              and take the next step towards your new home.
            </p>
          </div>

          <div className="buy-listings-count">
            <strong>{filteredProperties.length.toString().padStart(2, "0")}</strong>
            <span>
              {filteredProperties.length === 1
                ? "Property Available"
                : "Properties Available"}
            </span>
          </div>
        </div>

        {/* FILTER SUMMARY */}

        {hasFilters && (
          <div className="buy-active-filters">
            <div>
              <SlidersHorizontal size={15} />
              <span>Showing filtered results</span>
            </div>

            <Link href="/buy#available-properties">
              Clear filters
            </Link>
          </div>
        )}

        {/* SORT TOOLBAR */}

        <form
          action="/buy"
          method="GET"
          className="buy-listings-toolbar"
        >
          {keyword && (
            <input type="hidden" name="keyword" value={keyword} />
          )}

          {configuration && (
            <input
              type="hidden"
              name="configuration"
              value={configuration}
            />
          )}

          {budget && (
            <input type="hidden" name="budget" value={budget} />
          )}

          <div className="buy-listings-toolbar__info">
            <span className="buy-listings-toolbar__dot" />
            <span>
              {filteredProperties.length} matching{" "}
              {filteredProperties.length === 1 ? "property" : "properties"}
            </span>
          </div>

          <div className="buy-sort-control">
            <label htmlFor="buy-property-sort">Sort by</label>

            <div className="buy-sort-select">
              <select
                id="buy-property-sort"
                name="sort"
                defaultValue={sort}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="area-large">Largest Area</option>
              </select>

              <ChevronDown size={15} />
            </div>

            <button type="submit">Apply</button>
          </div>
        </form>

        {/* PROPERTY CARDS */}

        {filteredProperties.length > 0 ? (
          <div className="buy-property-grid">
            {filteredProperties.map((property, index) => (
              <article
                className="buy-property-card"
                key={property.id}
              >
                {/* IMAGE */}

                <Link
                  href={`/property/${property.slug}`}
                  className="buy-property-image-link"
                  aria-label={`View ${property.title}, property ID ${property.id}`}
                >
                  <div className="buy-property-image">
                    <Image
                      src={property.image}
                      alt={`${property.title} at ${property.location}`}
                      fill
                      priority={index < 2}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 620px"
                      className="buy-property-image__img"
                    />

                    {property.featured && (
                      <span className="buy-property-featured">
                        <CheckCircle2 size={13} />
                        FEATURED
                      </span>
                    )}

                    <span className="buy-property-reference">
                      ID: {property.id}
                    </span>

                    <span className="buy-property-image-action">
                      View Property
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>

                {/* DETAILS */}

                <div className="buy-property-content">

                  <div className="buy-property-topline">
                    <span className="buy-property-type">
                      RESIDENTIAL APARTMENT
                    </span>

                    <span className="buy-property-status">
                      <span />
                      Available
                    </span>
                  </div>

                  <div className="buy-property-heading">
                    <div className="buy-property-title">
                      <Link href={`/property/${property.slug}`}>
                        <h3>{property.title}</h3>
                      </Link>

                      <div className="buy-property-location">
                        <MapPin size={14} />
                        <span>{property.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* PRICE */}

                  <div className="buy-property-price">
                    <span>ASKING PRICE</span>
                    <strong>{property.price}</strong>
                  </div>

                  {/* SPECIFICATIONS */}

                  <div className="buy-property-specs">
                    <div className="buy-property-spec">
                      <span className="buy-property-spec__icon">
                        <BedDouble size={17} />
                      </span>

                      <div>
                        <span>Configuration</span>
                        <strong>{property.configuration}</strong>
                      </div>
                    </div>

                    <div className="buy-property-spec">
                      <span className="buy-property-spec__icon">
                        <Maximize2 size={16} />
                      </span>

                      <div>
                        <span>Area</span>
                        <strong>{property.area}</strong>
                      </div>
                    </div>

                    {property.floor && (
                      <div className="buy-property-spec">
                        <span className="buy-property-spec__icon">
                          <Building2 size={16} />
                        </span>

                        <div>
                          <span>Floor</span>
                          <strong>{property.floor}</strong>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* FOOTER */}

                  <div className="buy-property-footer">
                    <span className="buy-property-id">
                      REF. {property.id}
                    </span>

                    <Link
                      href={`/property/${property.slug}`}
                      className="buy-property-details"
                    >
                      Explore Details
                      <ArrowRight size={16} />
                    </Link>
                  </div>

                  {/* WHATSAPP */}

                  <a
                    href={getWhatsAppLink(property)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="buy-property-whatsapp"
                    aria-label={`Schedule a site visit for ${property.id} on WhatsApp`}
                  >
                    <MessageCircle size={17} />
                    Schedule a Site Visit
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* EMPTY STATE */

          <div className="buy-no-results">
            <div className="buy-no-results-icon">
              <Search size={25} />
            </div>

            <h3>No matching properties found</h3>

            <p>
              We couldn't find a property matching your current
              search. Try changing your filters to explore
              other available options.
            </p>

            <Link href="/buy#available-properties">
              Clear All Filters
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
