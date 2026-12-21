import data from "./products.json";

export const ranges = {
  "kotish-biotech": {
    title: "Kotish Biotech",
    description: "Explore medicines and supplements by name, ingredient or form.",
  },
  "ayutics-derma": {
    title: "Ayutics Derma",
    description: "Personal care, skin care and nutrition from Ayutics Derma.",
  },
} as const;

export type RangeSlug = keyof typeof ranges;

export interface Product {
  slug: string;
  name: string;
  range: RangeSlug;
  type: string;
  description: string;
  image: string;
  variant: { id: string; pack: string; strength?: string };
  relatedSlugs: string[];
}

// The local catalogue is the storefront data source until a backend is connected.
export const products = data as Product[];
const bySlug = new Map(products.map(product => [product.slug, product]));

export function getProduct(slug: string) {
  return bySlug.get(slug);
}

export function productUrl(slug: string) {
  return `/${slug}/`;
}

export function packLabel(product: Product) {
  const { strength, pack } = product.variant;
  return strength ? `${strength} · ${pack}` : pack;
}

export function productTypes(items: Product[]) {
  return [...new Set(items.map(product => product.type))];
}

export function filterProducts(items: Product[], query: string, type: string) {
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const term = normalize(query);
  return items.filter(product => {
    if (type && product.type !== type) return false;
    const searchable = [product.name, product.slug, product.type, product.description,
      ranges[product.range].title, packLabel(product)].join(" ");
    return !term || normalize(searchable).includes(term);
  });
}
