import { ranges } from "@/features/catalogue/catalogue";
import { CatalogueRoute } from "@/features/catalogue/catalogue-route";
import type { SearchParams } from "@/lib/query";

export const metadata = ranges["kotish-biotech"];

export default function KotishBiotechPage({ searchParams }: { searchParams: SearchParams }) {
  return <CatalogueRoute listing="kotish-biotech" searchParams={searchParams} />;
}
