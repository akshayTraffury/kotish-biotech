"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { filterProducts, productTypes, ranges, type Product, type RangeSlug } from "./catalogue";
import { ProductGrid } from "./product-card";

type Listing = "shop" | RangeSlug;
const listings: Listing[] = ["shop", "kotish-biotech", "ayutics-derma"];

function listingUrl(listing: Listing, query: string, type = "") {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (type) params.set("type", type);
  return `/${listing}/${params.size ? "?" + params.toString() : ""}`;
}

export function CataloguePage({ listing, items, initialQuery, initialType }: {
  listing: Listing;
  items: Product[];
  initialQuery: string;
  initialType: string;
}) {
  const types = productTypes(items);
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState(types.includes(initialType) ? initialType : "");
  const matches = filterProducts(items, query, type);
  const heading = listing === "shop" ? {
    title: "Our Products",
    description: "Search by product or ingredient and add packs to your order request.",
  } : ranges[listing];

  function update(nextQuery: string, nextType: string) {
    setQuery(nextQuery);
    setType(nextType);
    window.history.replaceState(null, "", listingUrl(listing, nextQuery, nextType));
  }

  return (
    <section className="wrap shop">
      <SectionHeading eyebrow="Product catalogue" title={heading.title} description={heading.description} />
      <div className="filters">
        <nav className="tabs ranges" aria-label="Product range">
          {listings.map(item => (
            <Link key={item} href={listingUrl(item, query)} aria-current={item === listing ? "page" : undefined}>
              {item === "shop" ? "All products" : ranges[item].title}
            </Link>
          ))}
        </nav>
        <div className="fields">
          <label className="lookup">
            <Icon name="search" />
            <input type="search" maxLength={100} aria-label="Search products" placeholder="Search products"
              value={query} onChange={event => update(event.target.value, type)} />
          </label>
          <select aria-label="Product type" value={type} onChange={event => update(query, event.target.value)}>
            <option value="">All types</option>
            {types.map(option => <option key={option}>{option}</option>)}
          </select>
        </div>
      </div>
      <div className="count">
        <span aria-live="polite">{matches.length} {matches.length === 1 ? "product" : "products"}</span>
        {(query || type) && <button type="button" onClick={() => update("", "")}>Clear filters</button>}
      </div>
      {matches.length ? <ProductGrid items={matches} /> : (
        <div className="empty">
          <h3>No matching products</h3>
          <p>Try a different name or product type.</p>
          <button className="outline" type="button" onClick={() => update("", "")}>Clear filters</button>
        </div>
      )}
      <p className="note">Our team will confirm pack sizes, availability and any prescription requirements.</p>
    </section>
  );
}
