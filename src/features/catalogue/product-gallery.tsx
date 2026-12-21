"use client";

import { useState } from "react";
import { CloseButton, Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import type { Product } from "./catalogue";
import { ProductImage } from "./product-image";

export function ProductGallery({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="largepic" aria-label="Enlarge product image" onClick={() => setOpen(true)}>
        <ProductImage product={product} eager sizes="(max-width: 680px) 70vw, 32vw" />
        <i><Icon name="plus" /></i>
      </button>
      <Dialog id="zoom" className="overlay" label={`${product.name} packaging`} open={open} onClose={() => setOpen(false)}>
        <CloseButton />
        {open && <ProductImage product={product} eager sizes="(max-width: 900px) 80vw, 680px" />}
      </Dialog>
    </>
  );
}
