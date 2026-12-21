"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand } from "@/components/ui/brand";
import { CloseButton, Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { products, productUrl, ranges, type RangeSlug } from "@/features/catalogue/catalogue";
import { useCart } from "@/features/order/cart";

const mainLinks = [
  { href: "/about/", label: "About" },
  { href: "/shop/", label: "Products" },
  { href: "/contact/", label: "Contact" },
];
const menuLinks = [
  { href: "/", label: "Home" },
  ...mainLinks.slice(0, 2),
  { href: "/careers/", label: "Careers" },
  mainLinks[2],
  { href: "/place-your-order/", label: "Cart" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const cart = useCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header>
        <div className="wrap nav">
          <nav aria-label="Main navigation">
            {mainLinks.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
          <Link href="/" className="brand"><Brand /></Link>
          <div className="header-actions">
            <Link href="/place-your-order/" className="cart-link" aria-label={`Cart, ${count} ${count === 1 ? "pack" : "packs"}`}>
              <Icon name="bag" />
              {count > 0 && <span className="cart-count" aria-hidden="true">{count}</span>}
            </Link>
            <button type="button" className="burger" aria-label="Open menu" aria-controls="menu"
              aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><i /><i /></button>
          </div>
        </div>
      </header>
      <Dialog id="menu" label="Navigation menu" open={menuOpen} onClose={closeMenu}>
        <div className="wrap nav">
          <span className="eyebrow">Menu</span>
          <Link href="/" className="brand" onClick={closeMenu}><Brand /></Link>
          <CloseButton className="round" label="Close menu" />
        </div>
        {menuOpen && (
          <div className="wrap navlinks">
            <nav className="bignav" aria-label="Site pages">
              {menuLinks.map(({ href, label }) => <Link key={href} href={href} onClick={closeMenu}>{label}</Link>)}
              <Link className="btn" href="/contact/?topic=quote" onClick={closeMenu}>Request a quote <Icon name="arrow" /></Link>
            </nav>
            <div className="menuranges">
              {(Object.keys(ranges) as RangeSlug[]).map(range => (
                <div key={range}>
                  <h3><Link href={productUrl(range)} onClick={closeMenu}>{ranges[range].title} <Icon name="arrow" /></Link></h3>
                  <div className="range-links">
                    {products.filter(product => product.range === range).map(product => (
                      <Link key={product.slug} href={productUrl(product.slug)} prefetch={false} onClick={closeMenu}>{product.name}</Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
