import { Faq } from "@/features/marketing/faq";
import { Hero } from "@/features/marketing/hero";
import { FeaturedProducts, Portfolio, ProductRanges, ProductRibbon } from "@/features/marketing/product-sections";
import { Introduction, Stories } from "@/features/marketing/stories";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductRibbon />
      <Introduction />
      <Portfolio />
      <FeaturedProducts />
      <ProductRanges />
      <Stories />
      <Faq />
    </>
  );
}
