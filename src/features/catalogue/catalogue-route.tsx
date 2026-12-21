import { queryValue, type SearchParams } from "@/lib/query";
import { products, type RangeSlug } from "./catalogue";
import { CataloguePage } from "./catalogue-page";

export async function CatalogueRoute({ listing, searchParams }: {
  listing: "shop" | RangeSlug;
  searchParams: SearchParams;
}) {
  const { q, type } = await searchParams;
  const query = queryValue(q).slice(0, 100);
  const selectedType = queryValue(type);
  const items = listing === "shop" ? products : products.filter(product => product.range === listing);

  return <CataloguePage key={JSON.stringify([listing, query, selectedType])}
    listing={listing} items={items} initialQuery={query} initialType={selectedType} />;
}
