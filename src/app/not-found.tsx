import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";

export default function NotFound() {
  return (
    <section className="wrap policy">
      <SectionHeading eyebrow="Kotish Biotech" title="Page not found" description="The page you’re looking for couldn’t be found." />
      <Link className="btn" href="/shop/">Browse products</Link>
    </section>
  );
}
