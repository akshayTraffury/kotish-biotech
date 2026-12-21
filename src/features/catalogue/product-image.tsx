import Image from "next/image";
import type { Product } from "./catalogue";

const cutouts = new Set(["derma3", "derma4", "derma5", "derma6", "derma8", "clorish", "k9", "k15", "k21"]);

const dimensions: Record<string, [number, number]> = {
  clorish: [431, 579],
  derma3: [130, 350],
  derma4: [200, 350],
  derma5: [197, 350],
  derma6: [243, 350],
  derma7: [1024, 386],
  derma8: [280, 300],
  k3: [768, 489],
  k4: [768, 475],
  k5: [907, 567],
  k6: [165, 342],
  k7: [264, 342],
  k8: [123, 342],
  k9: [686, 364],
  k10: [768, 343],
  k11: [768, 351],
  k12: [745, 574],
  k13: [556, 346],
  k14: [768, 570],
  k15: [768, 446],
  k16: [965, 628],
  k17: [768, 731],
  k18: [183, 342],
  k19: [747, 936],
  k20: [691, 474],
  k21: [674, 499],
  k22: [270, 212],
  k23: [600, 398],
};

export function ProductImage({ product, eager = false, sizes = "(max-width: 680px) 40vw, 22vw" }: {
  product: Product;
  eager?: boolean;
  sizes?: string;
}) {
  const [width, height] = dimensions[product.image];
  return (
    <span className={`studio ${product.image}`}>
      <span className="shadowcase">
        <span className={cutouts.has(product.image) ? "pack cut" : "pack"}>
          <Image src={`/assets/products/${product.image}.jpg`} alt={`${product.name} packaging`}
            width={width} height={height} sizes={sizes} loading={eager ? "eager" : "lazy"} />
        </span>
      </span>
    </span>
  );
}
