import { SectionHeading } from "@/components/ui/section-heading";
import { OrderRequest } from "@/features/order/order-request";

export const metadata = { title: "Place your order", description: "Review your products and prepare an order request for Kotish Biotech." };

export default function OrderPage() {
  return (
    <section className="wrap order-page">
      <SectionHeading eyebrow="Order enquiries" title="Your Cart" description="Review your selected packs and send an order request for pricing and availability." />
      <OrderRequest />
    </section>
  );
}
