"use client";

import { useSyncExternalStore } from "react";
import { getProduct, type Product } from "@/features/catalogue/catalogue";

export interface CartItem {
  productSlug: string;
  variantId: string;
  quantity: number;
}

export const maxQuantity = 999;
const storageKey = "kotish-cart-v1";
const emptyCart: CartItem[] = [];
const listeners = new Set<() => void>();
let rawCart: string | null | undefined;
let cart = emptyCart;

function readCart() {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw === rawCart) return cart;
    rawCart = raw;
    const parsed: unknown = JSON.parse(raw ?? "[]");
    const valid = new Map<string, CartItem>();
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        if (typeof item?.productSlug !== "string") continue;
        const product = getProduct(item.productSlug);
        if (!product || item.variantId !== product.variant.id || !Number.isInteger(item.quantity) || item.quantity < 1) continue;
        valid.set(item.variantId, {
          productSlug: product.slug,
          variantId: product.variant.id,
          quantity: Math.min(item.quantity, maxQuantity),
        });
      }
    }
    cart = [...valid.values()];
  } catch {
    // The cart remains usable in memory when browser storage is unavailable.
  }
  return cart;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const sync = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) listener();
  };
  window.addEventListener("storage", sync);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", sync);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, readCart, () => emptyCart);
}

function writeCart(next: CartItem[]) {
  cart = next;
  rawCart = JSON.stringify(next);
  try {
    window.localStorage.setItem(storageKey, rawCart);
  } catch {
    try {
      rawCart = window.localStorage.getItem(storageKey);
    } catch {
      // Keep the current in-memory snapshot.
    }
  }
  listeners.forEach(listener => listener());
}

export function addToCart(product: Product) {
  const current = readCart();
  const existing = current.find(item => item.variantId === product.variant.id);
  if (existing) {
    return setQuantity(existing.variantId, existing.quantity + 1);
  }
  writeCart([...current, { productSlug: product.slug, variantId: product.variant.id, quantity: 1 }]);
  return true;
}

export function setQuantity(variantId: string, quantity: number) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > maxQuantity) return false;
  writeCart(readCart().map(item => item.variantId === variantId ? { ...item, quantity } : item));
  return true;
}

export function removeFromCart(variantId: string) {
  writeCart(readCart().filter(item => item.variantId !== variantId));
}
