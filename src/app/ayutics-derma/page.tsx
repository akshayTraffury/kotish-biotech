import { ranges } from "@/features/catalogue/catalogue";
import { CatalogueRoute } from "@/features/catalogue/catalogue-route";
import type { SearchParams } from "@/lib/query";

export const metadata = ranges["ayutics-derma"];

export default function AyuticsDermaPage({ searchParams }: { searchParams: SearchParams }) {
  return <CatalogueRoute listing="ayutics-derma" searchParams={searchParams} />;
}
