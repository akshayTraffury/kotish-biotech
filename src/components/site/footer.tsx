import Form from "next/form";
import Link from "next/link";
import { Brand } from "@/components/ui/brand";
import { Icon } from "@/components/ui/icon";
import { company, whatsappLink } from "@/lib/company";

const groups = [
  { title: "Company", links: [["About us", "/about/"], ["Careers", "/careers/"], ["Contact us", "/contact/"]] },
  { title: "Products", links: [["All products", "/shop/"], ["Kotish Biotech", "/kotish-biotech/"], ["Ayutics Derma", "/ayutics-derma/"], ["Place your order", "/place-your-order/"]] },
  { title: "Support", links: [["FAQs", "/#faqs"], ["Request a quote", "/contact/?topic=quote"], [company.phoneLabel, `tel:${company.phone}`], [company.email, `mailto:${company.email}`]] },
];

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="bio">
          <Link className="brand" href="/"><Brand /></Link>
          <p>Kotish Biotech is a multispecialty healthcare company offering pharmaceuticals and personal care products since 2018.</p>
        </div>
        <div className="footlinks">
          {groups.map(group => (
            <div key={group.title}>
              <h4>{group.title}</h4>
              {group.links.map(([label, href]) => href.startsWith("/")
                ? <Link key={href} href={href}>{label}</Link>
                : <a key={href} href={href}>{label}</a>)}
            </div>
          ))}
          <div>
            <h4>Connect</h4>
            <div className="socials">
              <a aria-label="Facebook" href={company.facebook} target="_blank" rel="noopener noreferrer"><Icon name="facebook" /></a>
              <a aria-label="WhatsApp" href={whatsappLink()}><Icon name="wa" /></a>
              <a aria-label="Email" href={`mailto:${company.email}`}><Icon name="mail" /></a>
            </div>
          </div>
          <div className="quick">
            <h3>Ask about a product</h3>
            <Form action="/shop/">
              <input name="q" type="search" maxLength={100} placeholder="Enter a product name" aria-label="Product name" required />
              <button className="round" aria-label="Find product"><Icon name="arrow" /></button>
            </Form>
            <small>Search both product ranges.</small>
          </div>
        </div>
        <div className="bigtype" aria-hidden="true">Kotish</div>
        <div className="copyright">
          <span>© {new Date().getFullYear()} Kotish Biotech Pvt Ltd. All rights reserved.</span>
          <Link href="/privacy-policy/">Privacy policy</Link>
          <Link href="/terms/">Terms &amp; conditions</Link>
        </div>
      </div>
    </footer>
  );
}
