import { CatalogueRoute } from "@/features/catalogue/catalogue-route";
import type { SearchParams } from "@/lib/query";

export const metadata = { title: "Shop all products", description: "Browse the Kotish Biotech and Ayutics Derma product catalogue." };

export default function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  return <CatalogueRoute listing="shop" searchParams={searchParams} />;
}
