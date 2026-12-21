import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { CartFeedbackProvider } from "@/features/order/add-to-cart";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Caring Beyond Drugs | Kotish Biotech", template: "%s | Kotish Biotech" },
  description: "Explore Kotish Biotech medicines and Ayutics Derma personal care products. Check packs, request an order or contact the New Delhi team.",
  icons: { icon: "/assets/mark.svg" },
  referrer: "no-referrer",
};

export const viewport: Viewport = { themeColor: "#f7f7f1" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <CartFeedbackProvider>
          <a className="skip" href="#main">Skip to content</a>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </CartFeedbackProvider>
      </body>
    </html>
  );
}
