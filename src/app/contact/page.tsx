import { Icon, type IconName } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { EnquiryForm } from "@/features/enquiries/enquiry-form";
import { company, whatsappLink } from "@/lib/company";
import { queryValue, type SearchParams } from "@/lib/query";

export const metadata = { title: "Contact us", description: "Contact Kotish Biotech in New Delhi for product information, quotes and order enquiries." };

const channels: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "phone", label: "Call us", value: company.phoneLabel, href: `tel:${company.phone}` },
  { icon: "wa", label: "WhatsApp", value: "Chat with Kotish", href: whatsappLink() },
  { icon: "mail", label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: "pin", label: "Branch office", value: company.address, href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(company.address) },
  { icon: "clock", label: "Office hours", value: company.hours },
];

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const quote = queryValue(params.topic) === "quote";
  const slug = queryValue(params.product);

  return (
    <section className="wrap contact">
      <SectionHeading eyebrow="Contact us" title="Get in Touch" description="Ask about a product, request a quote or get help with an existing order." />
      <div className="contactlayout">
        <div className="contacts">
          {channels.map(channel => {
            const content = <><i><Icon name={channel.icon} /></i><span><small>{channel.label}</small>{channel.value}</span></>;
            return channel.href
              ? <a key={channel.label} href={channel.href}>{content}<Icon name="arrow" /></a>
              : <div key={channel.label}>{content}</div>;
          })}
        </div>
        <EnquiryForm key={`${quote}:${slug}`} quote={quote} productSlug={slug} />
      </div>
    </section>
  );
}
