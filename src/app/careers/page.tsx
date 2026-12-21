import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { EnquiryForm } from "@/features/enquiries/enquiry-form";
import { company } from "@/lib/company";

export const metadata = { title: "Careers", description: "Send your CV and introduce yourself to the Kotish Biotech team." };

export default function CareersPage() {
  return (
    <section className="wrap contact">
      <SectionHeading eyebrow="Careers" title="Join Kotish Biotech" description="Send your CV and tell us about the role you’re looking for." />
      <div className="contactlayout">
        <div>
          <Image className="careerpic" src="/assets/lab.png" width={1774} height={887}
            sizes="(max-width: 680px) 92vw, 35vw" alt="Scientist at work" />
          <h3>Careers at Kotish</h3>
          <p>Introduce yourself to our team in New Delhi. For questions about your application, contact us at <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
        </div>
        <EnquiryForm application />
      </div>
    </section>
  );
}
