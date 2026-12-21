"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { addToCart } from "./cart";
import type { Product } from "@/features/catalogue/catalogue";

const CartFeedback = createContext<(message: string) => void>(() => {});

export function CartFeedbackProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<{ message: string }>();
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(undefined), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <CartFeedback.Provider value={message => setNotice({ message })}>
      {children}
      <div className={notice ? "cart-toast" : "sr"} role="status">
        {notice && <><span>{notice.message}</span><Link href="/place-your-order/" onClick={() => setNotice(undefined)}>View cart</Link></>}
      </div>
    </CartFeedback.Provider>
  );
}

export function AddToCart({ product, children, className, label }: {
  product: Product;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const announce = useContext(CartFeedback);
  return (
    <button type="button" className={className} aria-label={label} onClick={() => {
      const added = addToCart(product);
      announce(added ? `${product.name} added to your cart.` : "Maximum pack quantity reached.");
    }}>
      {children}
    </button>
  );
}
