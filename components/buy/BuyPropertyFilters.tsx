
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

import "./BuyPropertyFilters.css";

type BuyPropertyFiltersProps = {
  searchParams?: {
    keyword?: string | string[];
    configuration?: string | string[];
    budget?: string | string[];
  };
};

function getValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default function BuyPropertyFilters({
  searchParams,
}: BuyPropertyFiltersProps) {
  const keyword = getValue(searchParams?.keyword);
  const configuration = getValue(searchParams?.configuration);
  const budget = getValue(searchParams?.budget);

  const hasFilters = Boolean(keyword || configuration || budget);

  return (
    <section
      className="buy-filters-section"
      aria-labelledby="buy-filters-title"
    >
      <div className="container">
        <div className="buy-filters-header">
          <div>
            <span className="buy-filters-eyebrow">
              <SlidersHorizontal size={14} />
              FIND YOUR PROPERTY
            </span>

            <h2 id="buy-filters-title">Search Properties</h2>

            <p>
              Refine your search to find a home that matches your needs.
            </p>
          </div>

          {hasFilters && (
            <Link
              href="/buy#available-properties"
              className="buy-reset-link"
            >
              <RotateCcw size={14} />
              Reset Filters
            </Link>
          )}
        </div>

        <form
          action="/buy"
          method="GET"
          className="buy-filters-form"
        >
          <div className="buy-filter-field buy-filter-search">
            <label htmlFor="property-keyword">
              Search Property
            </label>

            <div className="buy-filter-input-wrapper">
              <Search size={18} aria-hidden="true" />

              <input
                id="property-keyword"
                type="search"
                name="keyword"
                placeholder="Property name or ID"
                defaultValue={keyword}
              />
            </div>
          </div>

          <div className="buy-filter-field">
            <label htmlFor="property-configuration">
              Configuration
            </label>

            <div className="buy-filter-select-wrapper">
              <select
                id="property-configuration"
                name="configuration"
                defaultValue={configuration}
              >
                <option value="">All Configurations</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
              </select>
            </div>
          </div>

          <div className="buy-filter-field">
            <label htmlFor="property-budget">
              Your Budget
            </label>

            <div className="buy-filter-select-wrapper">
              <select
                id="property-budget"
                name="budget"
                defaultValue={budget}
              >
                <option value="">Any Budget</option>
                <option value="under-1cr">Under ₹1 Crore</option>
                <option value="1cr-1.5cr">₹1–1.5 Crore</option>
                <option value="above-1.5cr">Above ₹1.5 Crore</option>
              </select>
            </div>
          </div>

          <button type="submit" className="buy-filter-submit">
            <Search size={17} />
            Search
          </button>
        </form>

        <div className="buy-filters-bottom">
          <span>
            <span className="buy-filter-status-dot" />
            Explore residential properties
          </span>

          <span className="buy-filter-bottom-note">
            Your next home starts here.
          </span>
        </div>
      </div>
    </section>
  );
}
