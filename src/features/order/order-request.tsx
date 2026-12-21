"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { getProduct, packLabel, products, productUrl, type Product } from "@/features/catalogue/catalogue";
import { ProductImage } from "@/features/catalogue/product-image";
import { ContactFields, contactSummary, formText, validateContactForm } from "@/features/enquiries/form-fields";
import { MessageReview, type Message } from "@/features/enquiries/message-review";
import { addToCart, maxQuantity, removeFromCart, setQuantity, useCart, type CartItem } from "./cart";

function Quantity({ item, product }: { item: CartItem; product: Product }) {
  const [editing, setEditing] = useState<string>();
  const name = `quantity-${item.variantId}`;

  return (
    <label>Quantity (packs)
      <span className="quantity">
        <button type="button" aria-label={`Decrease quantity of ${product.name}`} disabled={item.quantity <= 1}
          onClick={() => setQuantity(item.variantId, item.quantity - 1)}><Icon name="minus" /></button>
        <input type="number" name={name} aria-label={`Quantity of ${product.name}`} inputMode="numeric"
          min={1} max={maxQuantity} required value={editing ?? item.quantity}
          onChange={event => {
            setEditing(event.target.value);
            setQuantity(item.variantId, event.target.valueAsNumber);
          }}
          onBlur={() => setEditing(undefined)} />
        <button type="button" aria-label={`Increase quantity of ${product.name}`} disabled={item.quantity >= maxQuantity}
          onClick={() => setQuantity(item.variantId, item.quantity + 1)}><Icon name="plus" /></button>
      </span>
    </label>
  );
}

function OrderRow({ item, product }: { item: CartItem; product: Product }) {
  const [selection, setSelection] = useState("standard");
  return (
    <div className="orderrow">
      <div className="thumb"><ProductImage product={product} sizes="(max-width: 680px) 58px, 160px" /></div>
      <h3><Link href={productUrl(product.slug)}>{product.name}</Link></h3>
      <div className="formgrid">
        <label>Strength / pack
          <select name={`pack-${item.variantId}`} value={selection} onChange={event => setSelection(event.target.value)}>
            <option value="standard">{packLabel(product)}</option>
            <option value="confirm">Confirm with Kotish</option>
            <option value="specify">Specify label details…</option>
          </select>
        </label>
        <Quantity item={item} product={product} />
        {selection === "specify" && (
          <label className="span">Strength or size on your pack
            <input name={`label-${item.variantId}`} maxLength={80} required placeholder="Enter the exact label, including mg, ml or IU" />
          </label>
        )}
        <div className="span fields">
          <Link className="linktext" href={productUrl(product.slug)}>Product details</Link>
          <button className="linktext" type="button" aria-label={`Remove ${product.name}`}
            onClick={() => removeFromCart(item.variantId)}>Remove</button>
        </div>
      </div>
    </div>
  );
}

export function OrderRequest() {
  const cart = useCart();
  const [message, setMessage] = useState<Message>();
  const available = products.filter(product => !cart.some(item => item.variantId === product.variant.id));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length || !validateContactForm(event.currentTarget)) return;
    const data = new FormData(event.currentTarget);
    const lines = cart.flatMap((item, index) => {
      const product = getProduct(item.productSlug);
      if (!product) return [];
      const choice = formText(data, `pack-${item.variantId}`);
      const label = choice === "specify" ? formText(data, `label-${item.variantId}`) + " (please verify)"
        : choice === "confirm" ? "Confirm with Kotish" : packLabel(product);
      return `${index + 1}. ${product.name} — ${label} — ${item.quantity} ${item.quantity === 1 ? "pack" : "packs"}`;
    });
    const note = formText(data, "note");
    setMessage({
      kind: "order request",
      subject: `Order enquiry — ${formText(data, "name")}`,
      body: `Hello Kotish Biotech,\n\nPlease confirm the price and availability of the following items.\n\n${lines.join("\n")}\n\n${contactSummary(data)}${note ? "\nOrder note: " + note : ""}`,
    });
  }

  return (
    <>
      {cart.length > 0 ? (
        <form className="panel order-panel" onSubmit={submit} onInput={event => {
          const field = event.target;
          if (field instanceof HTMLInputElement) field.setCustomValidity("");
        }}>
          <h2>Your products</h2>
          {cart.map(item => {
            const product = getProduct(item.productSlug);
            return product && <OrderRow key={item.variantId} item={item} product={product} />;
          })}
          {available.length > 0 && <label className="order-add">
            Add another product
            <select value="" onChange={event => {
              const product = getProduct(event.target.value);
              if (product) addToCart(product);
            }}>
              <option value="">Choose a product</option>
              {available.map(product => <option key={product.slug} value={product.slug}>{product.name}</option>)}
            </select>
          </label>}
          <h3>Your contact details</h3>
          <div className="formgrid">
            <ContactFields />
            <label className="span">Order note (optional)
              <input name="note" maxLength={200} placeholder="Delivery area or preferred callback time" />
            </label>
          </div>
          <div className="orderfoot">
            <p className="note">Check the pack details and leave out medical history. Kotish will confirm your request directly.</p>
            <button className="btn">Review request <Icon name="arrow" /></button>
          </div>
        </form>
      ) : (
        <div className="empty">
          <h2>Your cart is empty</h2>
          <p>Add products from the catalogue to prepare an order request.</p>
          <Link className="btn" href="/shop/">Browse products <Icon name="arrow" /></Link>
        </div>
      )}
      {message && <MessageReview message={message} onClose={() => setMessage(undefined)} />}
    </>
  );
}
