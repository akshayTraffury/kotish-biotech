import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { AddToCart } from "@/features/order/add-to-cart";
import { packLabel, productUrl, type Product } from "./catalogue";
import { ProductImage } from "./product-image";

function ProductCard({ product, eager }: { product: Product; eager: boolean }) {
  const label = `Add ${product.name} to cart`;
  return (
    <article className="card">
      <Link href={productUrl(product.slug)} className="selectpack" aria-label={`View ${product.name}`}>
        <ProductImage product={product} eager={eager} />
        <span className="add"><Icon name="arrow" /></span>
      </Link>
      <div className="cardinfo">
        <div>
          <Link className="productlink" href={productUrl(product.slug)}>{product.name}</Link>
          <p>{packLabel(product)}</p>
        </div>
        <AddToCart className="mini" label={label} product={product}>Add</AddToCart>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid">
      {items.map((product, index) => <ProductCard key={product.slug} product={product} eager={index < 3} />)}
    </div>
  );
}
