import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { Eyebrow } from "@/components/ui/section-heading";
import { getProduct, products, productUrl, ranges } from "@/features/catalogue/catalogue";
import { ProductGallery } from "@/features/catalogue/product-gallery";
import { ProductGrid } from "@/features/catalogue/product-card";
import { AddToCart } from "@/features/order/add-to-cart";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const range = ranges[product.range];
  const related = product.relatedSlugs.map(getProduct).filter(item => item !== undefined);

  return (
    <>
      <section className="wrap detail">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/shop/">Products</Link>{" / "}
          <Link href={productUrl(product.range)}>{range.title}</Link>{" / "}
          <span aria-current="page">{product.name}</span>
        </nav>
        <div className="detailinner">
          <ProductGallery product={product} />
          <div>
            <Eyebrow>{range.title}</Eyebrow>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <dl>
              <dt>Product type</dt><dd>{product.type}</dd>
              {product.variant.strength && <><dt>Strength</dt><dd>{product.variant.strength}</dd></>}
              <dt>Pack</dt><dd>{product.variant.pack}</dd>
            </dl>
            <div className="actions">
              <AddToCart className="btn" product={product}>Add to cart <Icon name="plus" /></AddToCart>
              <Link className="outline" href={`/contact/?topic=quote&product=${product.slug}`}>Request a quote</Link>
            </div>
            <p className="note">Confirm the exact pack with the team. For medicine selection or dosage, consult your doctor or pharmacist.</p>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="wrap related">
          <h2>More from {range.title}</h2>
          <ProductGrid items={related} />
        </section>
      )}
    </>
  );
}
