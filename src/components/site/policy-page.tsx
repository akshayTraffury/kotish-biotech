import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/lib/company";

export function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="wrap policy">
      <SectionHeading eyebrow="Kotish Biotech" title={title} />
      {children}
      <h3>Questions</h3>
      <p>Contact Kotish Biotech Pvt Ltd at <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
    </section>
  );
}
